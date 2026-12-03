def W(w, o=0.0, k=0): return {"w": w, "k": k, "o": o}
def B(o=0.0): return {"s": o}
SEGS = []
def seg(id, s, **kw): SEGS.append(dict(seg=id, s=s, **kw))
def S(el, v, at, **kw):
    d = {"k": "set", "el": el, "v": v, "at": at}
    d.update(kw)
    return d
def HL(els, at, d, cam=True):
    h = {"k": "hl", "els": els, "at": at, "d": d}
    if not cam: h["nocam"] = 1
    return h
def OP(w, at): return {"k": "open", "win": w, "at": at}
def CL(w, at): return {"k": "close", "win": w, "at": at}
P = "pop"
def SHOT(name, at): return S("gpx", name, at)                      # one real screen (capture PC / App Store screenshot)
def TO_GP(name, at): return [CL("tx", at), OP("gp", at), SHOT(name, at)]
def TO_TX(page, at): return [CL("gp", at), OP("tx", at), S("tx", page, at)]
def C(k, n, at): return S(k, str(n), at, snd=P)                  # light up item n on slide k
HK = [{"y": 90, "h": '<span class="anton wh" style="font-size:110px">PAID TO FILM</span>', "t": 0},
      {"y": 215, "h": '<span class="anton yel" style="font-size:200px">YOUR CHORES?</span>', "t": 0.3},
      {"y": 480, "h": '<span class="serif" style="font-size:56px">App Store 4.7 · Trustpilot 1.9</span>', "w": "trustpilot", "si": 1, "o": -0.1},
      {"y": 600, "h": '<span class="anton wh" style="font-size:80px">REAL OR </span><span class="anton yel" style="font-size:80px">FAKE?</span>', "w": "real", "si": 2, "o": -0.05}]
seg("hook", [
 ("i", "This app pays people to film their chores, with an iPhone strapped to their head.", [SHOT("as_record", B(0.0))]),
 ("i", "It has [4.7|four point seven] stars on the App Store, but [1.9|one point nine] on Trustpilot.", [], 0.3),
 ("i", "So is it real or fake? Stay for the mistakes part. That's where people lose their accounts.", [], 0.5),
 ("i", "Quick note before we start: this video is for education only. I'm not paid by any of these apps, and nobody can promise you'll earn. It depends on your country, your time, and the work available.", [], 0.5),
], hw="gp", hc={"x": 800, "y": 500, "z": 0.8175, "z2": 0.86}, hbg=0.55, hk=HK,
   chips=["What", "Who", "Need", "Sign up", "Strap", "Task", "Review", "Paid", "Pay", "Real?", "Bans", "Recap"])
seg("f1", [
 ("t", "Today I'll show you who can join, how to set it up step by step, and how you actually get paid. First, what is Atlas Capture?", [*TO_TX("what", B(-0.35))], 0.3),
 ("x", "It's an iPhone app run by a company called Atlas Capture, [LLC.|L L C.]", [C("what", 1, W("iphone", 0.0))], 0.3),
 ("x", "You film everyday chores at home, like folding laundry, washing dishes, wiping counters and watering plants.", [
   *TO_GP("atlas_100", W("you", -0.2)), SHOT("atlas_tasks", W("washing", -0.2))], 0.3),
 ("x", "The phone sits on your head, so the video shows your hands doing the work, not your face.", [SHOT("as_record", W("phone", -0.2))], 0.3),
 ("x", "Why would anyone pay for that? Because companies building robots need thousands of hours of real hands doing real tasks, so their robots can learn.", [
   *TO_TX("what", W("why", -0.3)), C("what", 2, W("why", 0.0)), C("what", 3, W("robots", 0.0))], 0.3),
 ("x", "Atlas says the recordings train AI and robotics models, and it pays per approved hour of video.", [
   *TO_GP("safety_100", W("atlas", -0.2)), *TO_TX("what", W("pays", -0.2)), C("what", 4, W("pays", 0.0))], 0.4),
], n=1, b1="WHAT", name="What it is")
seg("f2", [
 ("t", "Now, who can join?", [*TO_TX("who", B(-0.35))], 0.3),
 ("x", "Atlas says sign up is open in most countries, but the tasks and the payouts change from country to country.", [
   *TO_GP("faq_where", W("atlas", -0.2)), *TO_TX("who", W("tasks", -0.1)), C("who", 1, W("tasks", 0.0))], 0.3),
 ("x", "If you're in Nigeria, yes, you can sign up. The Globe and Mail spoke to a recorder in Nigeria who was paid by Atlas.", [
   C("who", 2, W("nigeria", 0.0))], 0.3),
 ("x", "If you're in the US, yes. The app is on the US App Store.", [C("who", 3, W("us", 0.0)), *TO_GP("as_page", W("app", -0.2))], 0.3),
 ("x", "But it does not publish a list of countries, so open the app first and check that tasks show up where you live.", [
   *TO_TX("who", W("but", -0.2)), HL(["who1"], W("check", -0.1), 2.0, cam=False)], 0.3),
 ("x", "The App Store lists it for adults only, so you must be eighteen or older.", [C("who", 4, W("adults", 0.0))], 0.3),
 ("x", "And here's the big one: it's iPhone only. There is no Android app.", [C("who", 5, W("iphone", 0.0)), HL(["who5"], W("no", -0.1), 2.2, cam=False)], 0.3),
 ("x", "So if you see an Atlas Capture [APK|A P K] for Android on some website, it's not from Atlas. Don't install it.", [], 0.4),
], n=2, b1="WHO", name="Who can join")
seg("f3", [
 ("t", "Before you start, here's what you need.", [*TO_TX("need", B(-0.35))], 0.3),
 ("x", "One: an iPhone [11|eleven] or newer.", [C("need", 1, W("one", 0.0)), *TO_GP("vision_100", W("iphone", 0.0))], 0.3),
 ("x", "Atlas says these models are not supported: the iPhone [SE,|S E,] the [16e,|sixteen e,] the [6|six] to [8,|eight,] the [X,|ten,] the [XR,|ten R,] and the [XS.|ten S.]", [
   SHOT("vision_not", W("these", -0.2))], 0.3),
 ("x", "Two: a headstrap that holds your phone at eye level. Atlas says you get it from the app.", [
   *TO_TX("need", W("two", -0.2)), C("need", 2, W("two", 0.0))], 0.3),
 ("x", "Three: a steady internet connection, because you'll be uploading video.", [C("need", 3, W("three", 0.0))], 0.3),
 ("x", "And four: your real [ID,|I D,] because you verify your identity before your first payout.", [C("need", 4, W("four", 0.0))], 0.3),
 ("x", "One tip before you spend anything: check that tasks and pay show up for your country first.", [HL(["need2"], W("tip", -0.1), 2.2, cam=False)], 0.4),
], n=3, b1="NEED", name="What you need")
seg("f4", [
 ("t", "Step one: download the right app and sign up.", [*TO_TX("s1", B(-0.35))], 0.3),
 ("x", "Open the App Store on your iPhone and search for Atlas Capture.", [C("s1", 1, W("open", 0.0)), *TO_GP("as_page", W("search", -0.2))], 0.3),
 ("x", "The real one is called Atlas Capture, Earn Money, and the seller is Atlas Capture, [LLC.|L L C.] It's free to download.", [
   SHOT("as_seller", W("seller", -0.3)), *TO_TX("s1", W("free", -0.2)), C("s1", 2, W("free", 0.0))], 0.3),
 ("x", "This is the app's own screenshot from its store page. You'll see a list of tasks, each with its pay and its time.", [
   *TO_GP("as_tasks", W("this", -0.2))], 0.3),
 ("x", "Now create your account. Atlas's support page says: sign up, and verify your email.", [
   *TO_GP("support_100", W("now", -0.2))], 0.3),
 ("x", "Use your real name, the same one that's on your [ID,|I D,] and an email you actually check.", [
   *TO_TX("s1", W("use", -0.2)), C("s1", 3, W("real", 0.0))], 0.3),
 ("x", "And make only one account. One person, one account.", [C("s1", 4, W("one", 0.0))], 0.4),
], n=4, b1="STEP 1", name="Download and sign up")
seg("f5", [
 ("t", "Step two: set up your headstrap.", [*TO_TX("s2", B(-0.35))], 0.3),
 ("x", "The headstrap holds your iPhone at eye level, so the camera sees what you see.", [C("s2", 1, W("headstrap", 0.0)), *TO_GP("as_record", W("camera", -0.2))], 0.3),
 ("x", "The app's own screenshot says it plainly: it films your hands, not your face.", [], 0.3),
 ("x", "Before your first task, do a short test. Put the strap on, open the camera, and hold your hands out in front of you.", [
   *TO_TX("s2", W("before", -0.2)), C("s2", 2, W("test", 0.0))], 0.3),
 ("x", "If you can see both hands in the middle of the screen, the angle is right.", [C("s2", 3, W("both", 0.0))], 0.3),
 ("x", "Turn on the lights, clear the space, and keep the phone charged. Dark, shaky video gets rejected.", [C("s2", 4, W("turn", 0.0))], 0.4),
], n=5, b1="STEP 2", name="Headstrap set-up")
seg("f6", [
 ("t", "Step three: your first task. Go slowly.", [*TO_TX("s3", B(-0.35))], 0.3),
 ("x", "And if this is helping you, subscribe, because I'm doing full step by step setups like this for more apps.", [], 0.3),
 ("x", "Open the app and pick a task. The store page says you see the payout before you start, so read it, and read the time it takes.", [
   C("s3", 1, W("open", 0.0)), *TO_GP("as_tasks", W("store", -0.2))], 0.3),
 ("x", "Then read every instruction. The app calls out each step while you record.", [
   *TO_GP("atlas_how", W("then", -0.2))], 0.3),
 ("x", "Atlas's own example task, fold laundry, says the video should be two minutes or more.", [
   SHOT("atlas_fold", W("example", -0.2)), *TO_TX("s3", W("two", -0.2)), C("s3", 2, W("two", 0.0))], 0.3),
 ("x", "While you record, keep both hands in view, move at a normal speed, and do the whole task from start to finish.", [
   C("s3", 3, W("both", 0.0))], 0.3),
 ("x", "Don't film other people's faces, your documents, or anything private. You're the one sending this video to a company.", [
   C("s3", 4, W("other", 0.0)), HL(["s34"], W("private", -0.1), 2.0, cam=False)], 0.4),
], n=6, b1="STEP 3", name="Your first task")
seg("f7", [
 ("t", "Step four: submit it, and wait for review.", [*TO_TX("s4", B(-0.35))], 0.3),
 ("x", "Upload the video, on [Wi-Fi|wi fi] if you can, because these files are big.", [C("s4", 1, W("upload", 0.0))], 0.3),
 ("x", "Then a reviewer checks it. Atlas says they check three things: hands in view, movement, and video quality.", [
   *TO_GP("atlas_how", W("then", -0.2)), SHOT("atlas_how_z", W("three", -0.2))], 0.3),
 ("x", "Each video is approved, held for review, or rejected with a reason.", [
   *TO_TX("s4", W("each", -0.2)), C("s4", 2, W("approved", 0.0))], 0.3),
 ("x", "Only approved hours get paid. So if a video is rejected, read the reason before you record the next one.", [
   C("s4", 3, W("only", 0.0))], 0.3),
 ("x", "And if you think a rejection was wrong, a review site that checked the app's terms reports that you have [30|thirty] days to dispute it.", [
   C("s4", 4, W("thirty", 0.0))], 0.4),
], n=7, b1="STEP 4", name="Submit and review")
seg("f8", [
 ("t", "Step five: how you get paid.", [*TO_TX("pay", B(-0.35))], 0.3),
 ("x", "Here's what Atlas itself says. Approved hours reach your wallet in the app each Monday.", [
   *TO_GP("faq_paid", W("heres", -0.2)), *TO_TX("pay", W("approved", -0.2)), C("pay", 1, W("monday", 0.0))], 0.3),
 ("x", "You can withdraw from [$10|ten dollars], but withdrawals only unlock after [5|five] approved hours.", [
   *TO_GP("atlas_first", W("withdraw", -0.3)), *TO_TX("pay", W("withdrawals", -0.2)), C("pay", 2, W("ten", 0.0)), C("pay", 3, W("five", 0.0))], 0.3),
 ("x", "Before your first payout, you verify your [ID.|I D.] That's why your account name must match your real [ID.|I D.]", [
   C("pay", 4, W("before", 0.0))], 0.3),
 ("x", "Atlas does not list its payout methods on its website. The app's own screenshot shows a bank account or a crypto wallet with a stablecoin.", [
   *TO_GP("as_cashout", W("apps", -0.2)), *TO_TX("pay", W("crypto", 0.4)), C("pay", 5, W("crypto", 0.5))], 0.3),
 ("x", "And The Globe and Mail reported that a recorder in Nigeria was paid in a dollar stablecoin, which is a crypto coin that tracks the US dollar.", [], 0.3),
 ("x", "So, Nigeria: what you can withdraw to depends on what the app offers in your country. Check it inside the app before you record a lot.", [
   HL(["pay5"], W("check", -0.1), 2.2, cam=False)], 0.4),
], n=8, b1="STEP 5", name="Getting paid")
seg("f9", [
 ("t", "So how much does it actually pay?", [*TO_TX("earn", B(-0.35))], 0.3),
 ("x", "Atlas does not publish a rate. It says pay is per approved hour, and it varies by country and task.", [
   *TO_GP("faq_earn", W("atlas", -0.2)), *TO_TX("earn", W("varies", -0.2)), C("earn", 1, W("varies", 0.0))], 0.3),
 ("x", "The only real numbers come from reporting. In October, The Globe and Mail found recorders in the Philippines and Nigeria earning about [$2.86|two dollars eighty six] to [$2.94|two dollars ninety four] an hour.", [
   *TO_GP("origin_pay", W("only", -0.2)), *TO_TX("earn", W("about", -0.1)), C("earn", 2, W("about", 0.0))], 0.3),
 ("x", "That's reported, not promised. Your tasks and your pay may be different, and it varies.", [C("earn", 3, W("reported", 0.0))], 0.3),
 ("x", "So think of it as small extra money for chores you were going to do anyway, not a salary.", [C("earn", 4, W("small", 0.0))], 0.4),
], n=9, b1="PAY", name="What it pays")
seg("f10", [
 ("t", "Now the big question: is it real, or fake?", [*TO_TX("real", B(-0.35))], 0.3),
 ("x", "It's a real company with a live iPhone app, and reporters have spoken to people it has paid.", [C("real", 1, W("real", 0.0))], 0.3),
 ("x", "On the US App Store, it has [4.7|four point seven] stars from about [1,700|seventeen hundred] ratings.", [
   *TO_GP("as_rating", W("on", -0.2)), *TO_TX("real", W("stars", 0.2)), C("real", 2, W("stars", 0.3))], 0.3),
 ("x", "But on Trustpilot it scores [1.9,|one point nine,] from about [95|ninety five] reviews, and many of them are about late payments and paused accounts.", [
   *TO_GP("trust_100", W("but", -0.2)), *TO_TX("real", W("late", -0.2)), C("real", 3, W("late", 0.0))], 0.3),
 ("x", "And read the privacy policy. It says your video may include biometric data, and that it can be kept for research. You can ask for it to be deleted.", [
   *TO_GP("privacy_bio", W("read", -0.2)), *TO_TX("real", W("deleted", -0.3)), C("real", 4, W("deleted", -0.2))], 0.3),
 ("x", "So my honest answer: it's real, and it pays, but it pays little, payments can be slow, and you're sharing video of your home.", [
   HL(["real3"], W("honest", 0.0), 2.4, cam=False)], 0.4),
], n=10, b1="REAL?", name="Real or fake?")
seg("f11", [
 ("t", "Here are the mistakes that get accounts banned, or never paid.", [*TO_TX("ban", B(-0.35))], 0.3),
 ("x", "Mistake one: using a VPN, or faking your location. Atlas's terms forbid it, so only use the app from where you actually live.", [
   C("ban", 1, W("one", 0.0)), *TO_GP("terms_vpn", W("atlass", -0.2)), *TO_TX("ban", W("only", -0.1))], 0.3),
 ("x", "Mistake two: a fake or borrowed [ID.|I D.] Your payout is tied to your verified [ID,|I D,] so the names must match.", [C("ban", 2, W("two", 0.0))], 0.3),
 ("x", "Mistake three: sharing accounts. Don't record on a friend's account, and don't let anyone record on yours.", [C("ban", 3, W("three", 0.0)), *TO_GP("terms_one", W("dont", -0.2))], 0.3),
 ("x", "Mistake four: sloppy videos. Hands out of view, dark rooms, or stopping halfway means rejected hours.", [*TO_TX("ban", W("mistake", -0.3)), C("ban", 4, W("four", 0.0))], 0.3),
 ("x", "And mistake five: downloading an Android [APK|A P K] that says Atlas Capture. It's not the real app. Never install apps from random websites.", [
   C("ban", 5, W("five", 0.0)), HL(["ban5"], W("never", -0.2), 2.0, cam=False)], 0.4),
], n=11, b1="BANS", name="Mistakes that get you banned")
seg("f12", [
 ("t", "Let's recap.", [*TO_TX("recap", B(-0.35))], 0.3),
 ("x", "Atlas Capture pays you to film chores with an iPhone [11|eleven] or newer on a headstrap.", [S("rc", "1", W("atlas", -0.1), snd=P)], 0.2),
 ("x", "Sign up is open in most countries, including Nigeria and the US, for adults, on iPhone only.", [S("rc", "2", W("sign", -0.1), snd=P)], 0.2),
 ("x", "Keep your hands in view, and you get paid only for approved hours.", [S("rc", "3", W("keep", -0.1), snd=P)], 0.2),
 ("x", "Money reaches your wallet on Mondays, and you can withdraw from [$10|ten dollars] after [5|five] approved hours, once your [ID|I D] is verified.", [
   S("rc", "4", W("money", -0.1), snd=P)], 0.2),
 ("x", "And the reported pay is low, around [$3|three dollars] an hour, so go in with your eyes open.", [S("rc", "5", W("reported", -0.1), snd=P)], 0.4),
], n=12, b1="RECAP", name="Recap")
seg("cta", [
 ("o", "In my next video: [micro1,|micro one,] another app that pays people to record videos for AI. MIT Technology Review reported it pays recorders in more than [50|fifty] countries, including Nigeria. I'll show you, step by step, how to create your account, get verified and get paid.", [
   S("rcn", "1", W("next", -0.1), snd="ding")], 0.3),
 ("o", "Remember: a real app never asks you to pay to join. If anyone asks for money first, walk away.", [S("rcn", "2", W("remember", -0.1))], 0.35),
 ("o", "Know someone who's always cleaning the house? Send them this video. At least now the dishes can film themselves.", [], 0.35),
 ("o", "Save this, and follow {TM_diamond.|T M Diamond.}", []),
])
