# long/11 "How to make money online in 2027: 8 websites, one is a trap" (landscape). Screens: captures/long11_01 (+02).
def W(w, o=0.0, k=0): return {"w": w, "k": k, "o": o}
def B(o=0.0): return {"s": o}
SEGS = []
def seg(id, s, **kw): SEGS.append(dict(seg=id, s=s, **kw))
def S(el, v, at, **kw):
    d = {"k": "set", "el": el, "v": v, "at": at}; d.update(kw); return d
def OP(w, at): return {"k": "open", "win": w, "at": at}
def CL(w, at): return {"k": "close", "win": w, "at": at}
def G(name, at, first=False):
    a = [S("gpx", name, at, snd="thock" if name.endswith("_z") else "pop")]
    return ([CL("tx", at), OP("gp", at)] + a) if first else a
def TX(page, at): return [CL("gp", at), OP("tx", at), S("tx", page, at)]
def C(k, n, at): return S(k, str(n), at, snd="pop")
def DONE(n, at): return S("done", str(n), at, snd="ding")
def TK(n): return [*TX(f"q{n}", B(-0.35))]
HK = [{"y": 34, "h": '<span class="anton wh" style="font-size:108px">8 WEBSITES THAT SAY THEY PAY</span>', "t": 0},
      {"y": 158, "h": '<span class="anton yel" style="font-size:176px">ONE IS A TRAP</span>', "t": 0.35}]
seg("hook", [
 ("i", "Eight websites. All of them say they'll pay you to work online. Seven are real. One will take your money.", [S("tx", "wall", B(0.0))]),
 ("i", "Look at the board, and pick the one you don't trust. Because the trap doesn't look like a trap.", [], 0.5),
 ("i", "Quick note. This video is for education only. I'm not paid by any of these websites, and nobody can promise you'll earn. It depends on your country, your time, and the work available.", [], 0.45),
 ("i", "For each real one, I'll show you who can join, including Nigeria, how to start, how you get paid, and the catch they don't put in big letters.", [], 0.45),
], hw="tx", hc={"x": 800, "y": 500, "z": 0.8175, "z2": 0.8175}, hbg=0.0, hk=HK,
   chips=["Site 1", "Site 2", "Site 3", "Site 4", "Site 5", "Site 6", "Site 7", "Site 8", "Get paid", "7 days"])
seg("f1", [
 ("t", "Site one. Small tasks for artificial intelligence companies.", TK(1), 0.3),
 ("x", "It's called OneForma. Companies need real people to teach their systems: record a sentence, label a picture, or judge which answer is better.", [*G("s1_home", W("its", -0.1), True)], 0.3),
 ("x", "It belongs to a company called Centific, and it says it works with people in more than a hundred countries.", [*TX("b1", W("it", -0.2)), C("b1", 1, W("centific", 0.0)), C("b1", 2, W("hundred", 0.0))], 0.3),
 ("x", "To start, create a free profile. Add your languages, your country, and what you know. Then open the jobs page, and apply to the projects that match you.", [C("b1", 3, W("free", 0.0)), C("b1", 4, W("apply", 0.0))], 0.3),
 ("x", "Some projects give you a short test first. Go slowly, and read the instructions twice. They want careful people, not fast ones.", [], 0.3),
 ("x", "You see the rate before you start. It's fixed for each project, and there are no platform fees.", [*G("s1_rate_z", W("rate", -0.3), True)], 0.3),
 ("x", "Payment goes to Payoneer or PayPal, every week or every two weeks, and the minimum is usually ten dollars.", [*G("s1_pay_z", W("payment", -0.1))], 0.3),
 ("x", "Now the catch. Projects depend on your language and your country. Some weeks, there may be nothing for you. So never make it your only plan.", [*TX("c1", W("now", -0.2)), C("c1", 1, W("projects", 0.0)), C("c1", 2, W("nothing", 0.0)), C("c1", 3, W("only", 0.0))], 0.35),
 ("x", "And here's a tip. If you speak Yoruba, Igbo, Hausa, or Pidgin, write it in your profile. Fewer people have it, and that can help you.", [C("c1", 4, W("yoruba", 0.0)), DONE(1, W("help", 0.0))], 0.5),
], n=1, b1="", name="Small tasks for AI companies")
seg("f2", [
 ("t", "Site two. You listen, and you type.", TK(2), 0.3),
 ("x", "This is GoTranscript. Someone sends in a recording, and you type what you hear.", [*G("s2_home", W("this", -0.1), True)], 0.3),
 ("x", "You need a computer, good headphones, a quiet room, and patience. No degree.", [*TX("b2", W("you", -0.2)), C("b2", 1, W("computer", 0.0)), C("b2", 2, W("headphones", 0.0)), C("b2", 3, W("degree", 0.0))], 0.3),
 ("x", "Joining is two steps. First, you read their rules and answer a short quiz. Then you type a sample recording. If you pass, you can pick jobs.", [C("b2", 4, W("first", 0.0)), C("b2", 5, W("sample", 0.0))], 0.3),
 ("x", "They pay every Friday, by PayPal or Payoneer.", [*G("s2_fri_z", W("friday", -0.5), True)], 0.3),
 ("x", "On its Yoruba page, the rate is fifty cents, up to a dollar twenty, for each minute of audio.", [*G("s2_rate_z", W("yoruba", -0.2))], 0.3),
 ("x", "Read that again. A minute of audio. Not a minute of work. Their own page says so.", [*TX("c2", W("read", -0.2)), C("c2", 1, W("audio", 0.0)), *G("s2_aud_z", W("their", -0.2), True)], 0.4),
 ("x", "For a beginner, one minute of audio can easily take four or five minutes to type. So do that math before you get excited.", [*TX("c2", W("for", -0.2)), C("c2", 2, W("four", 0.0))], 0.35),
 ("x", "And there's a second catch. It isn't always open for every language. So on their jobs page, choose your language first, and see if it's taking people. If it isn't, come back and check again next week.", [*G("s2_lang_z", W("so", -0.2), True), *TX("c2", W("if", -0.2, 1)), C("c2", 3, W("back", 0.0)), DONE(2, W("week", 0.0))], 0.5),
], n=2, b1="", name="Listen and type")
seg("f3", [
 ("t", "Site three. Get paid to say what you think.", TK(3), 0.3),
 ("x", "UserTesting shows you a website or an app. You try to use it, and you talk while you do it. Like, I can't find the button. Why is this so hard?", [*G("s3_home", W("usertesting", -0.1), True)], 0.3),
 ("x", "That's the job. Companies pay to hear you get confused.", [], 0.35),
 ("x", "The pay depends on the kind of test and how long it takes, and you always see the amount before you start. The money goes to your PayPal fourteen days later.", [*TX("m3", W("pay", -0.2)), C("m3", 1, W("kind", 0.0)), C("m3", 2, W("amount", 0.0)), C("m3", 3, W("paypal", 0.0)), *G("s3_14_z", W("fourteen", -0.4), True)], 0.3),
 ("x", "To join, you apply on their page, and record a practice test. That one isn't paid. Talk the whole time, even when it feels strange. If you go quiet, they learn nothing from you.", [*G("s3_apply", W("to", -0.1))], 0.3),
 ("x", "So why isn't everybody doing this? Two reasons.", [], 0.35),
 ("x", "First, each test looks for a certain kind of person, so you'll be turned away a lot. That's normal.", [*TX("c3", W("first", -0.2)), C("c3", 1, W("certain", 0.0))], 0.3),
 ("x", "Second, your country. The US, the UK, Canada, India and South Africa are on the list. But Nigeria and Ghana are not.", [*G("s3_ng_z", W("but", -0.3), True)], 0.35),
 ("x", "Somebody will tell you to use a VPN, and pretend you're in America. Don't. They can close your account, and you lose what you earned.", [*TX("c3", W("somebody", -0.2)), C("c3", 2, W("vpn", 0.0)), C("c3", 3, W("lose", 0.0))], 0.35),
 ("x", "If your country isn't allowed, skip it. The next one takes you.", [DONE(3, W("skip", 0.0))], 0.5),
], n=3, b1="", name="Test websites and apps")
seg("f4", [
 ("t", "Site four. Teach a language you already speak.", TK(4), 0.3),
 ("x", "This is Preply. Students from all over the world book you for one to one lessons on video.", [*G("s4_home", W("this", -0.1), True)], 0.3),
 ("x", "And no, it says you don't need a teaching certificate. You have to be eighteen, and you have to be clear and patient.", [*TX("b4", W("and", -0.2)), C("b4", 1, W("certificate", 0.0)), C("b4", 2, W("eighteen", 0.0))], 0.3),
 ("x", "Nigeria isn't on its list of blocked countries. So you can apply.", [C("b4", 3, W("nigeria", 0.0))], 0.3),
 ("x", "Here's how. On a computer, click Become a tutor. Choose what you teach. Add a real photo. Then record a short video, saying who you are, who you help, and how your lessons work.", [*G("s4_reg_z", W("on", -0.1), True), *TX("b4", W("then", -0.2)), C("b4", 4, W("record", 0.0))], 0.3),
 ("x", "That video is everything. Good light. No noise. And smile. Students choose in seconds. Then Preply reviews you, within five working days.", [C("b4", 5, W("five", 0.0))], 0.3),
 ("x", "For your price, look at what other tutors of your language charge, and start a little lower. After your first good reviews, raise it.", [], 0.3),
 ("x", "You set your own price. Now, the catch, and it's a big one. The first lesson with every new student is a trial, and Preply keeps all of it.", [*TX("c4", W("now", -0.2)), C("c4", 1, W("trial", 0.0))], 0.35),
 ("x", "After that, it takes thirty three percent from new tutors, and that goes down as you teach more hours, to eighteen percent.", [*G("s4_com_z", W("thirty", -0.4), True)], 0.3),
 ("x", "So the money isn't in the first lesson. It's in the student who comes back every week.", [*TX("c4", W("so", -0.2)), C("c4", 2, W("back", 0.0)), DONE(4, W("week", 0.0))], 0.5),
], n=4, b1="", name="Teach your language")
seg("f5", [
 ("t", "Site five is already in your pocket.", TK(5), 0.3),
 ("x", "Shutterstock sells pictures and videos to businesses, and you can put yours there. A market. A bus stop. Jollof rice on a plate.", [*G("s5_home", W("shutterstock", -0.1), True)], 0.3),
 ("x", "You must be eighteen, and everything has to be your own work. Never upload pictures from Google.", [*G("s5_age_z", W("eighteen", -0.3))], 0.3),
 ("x", "And if we can see someone's face, you need a signed permission form, called a release. No form, no sale.", [*TX("b5", W("and", -0.2)), C("b5", 1, W("face", 0.0)), C("b5", 2, W("signed", 0.0))], 0.3),
 ("x", "Open a free contributor account, upload your clearest photos, and give each one a simple title and keywords. Think like the buyer. Not my lunch, but Nigerian jollof rice with chicken.", [C("b5", 3, W("free", 0.0)), C("b5", 4, W("keywords", 0.0))], 0.3),
 ("x", "Now the catch. From January twenty twenty seven, the standard share is fifteen percent of each sale, and you need twenty five dollars before they pay you.", [*G("s5_pct_z", W("standard", -0.3), True), *G("s5_min_z", W("twenty", -0.2, 2))], 0.35),
 ("x", "So this one is slow. Nobody lives on ten photos. But a photo you upload once can sell again and again.", [*TX("c5", W("so", -0.2)), C("c5", 1, W("slow", 0.0)), C("c5", 2, W("again", 0.0)), DONE(5, W("again", 0.3))], 0.5),
], n=5, b1="", name="Sell your photos")
seg("f6", [
 ("t", "You're past halfway. Have you picked your trap yet?", TX("score", B(-0.35)), 0.35),
 ("x", "Write the number in the comments now, before I show you. No changing it later. And subscribe, so you don't miss the next one.", [], 0.45),
 ("x", "Site six. Sell one small skill.", [*TX("q6", W("site", -0.3))], 0.3),
 ("x", "On Fiverr, you don't look for a boss. You open a small shop, called a gig, and buyers come to you.", [*G("s6_home", W("on", -0.1), True)], 0.3),
 ("x", "Create a free account, switch to selling, and make a gig. You choose the title, the price, how many days you need, and the pictures buyers will see.", [*G("s6_join", W("create", -0.1))], 0.3),
 ("x", "But most beginners do this wrong. They write, I will do graphic design. And so do thousands of others.", [*TX("b6", W("but", -0.2)), C("b6", 1, W("write", 0.0))], 0.35),
 ("x", "Go smaller. I will design a flyer for your church event. I will clean up your messy Excel sheet. Now the right buyer knows it's for them.", [C("b6", 2, W("flyer", 0.0)), C("b6", 3, W("excel", 0.0))], 0.3),
 ("x", "Then make three samples yourself, even if nobody paid you for them, and put them in the gig. Samples beat promises.", [C("b6", 4, W("three", 0.0))], 0.3),
 ("x", "It's free to open. You keep eighty percent of each order, and Fiverr keeps twenty.", [*TX("m6", W("its", -0.1)), C("m6", 1, W("free", 0.0)), C("m6", 2, W("eighty", 0.0)), C("m6", 3, W("twenty", 0.0))], 0.3),
 ("x", "And after the order is done, the money normally waits fourteen days before you can take it out.", [C("m6", 4, W("fourteen", 0.0))], 0.3),
 ("x", "So if you need rent on Friday, this isn't it. This is something you build.", [*TX("c6", W("so", -0.2)), C("c6", 1, W("rent", 0.0)), C("c6", 2, W("build", 0.0)), DONE(6, W("build", 0.1))], 0.5),
], n=6, b1="", name="Sell one small skill")
seg("f7", [
 ("t", "Site seven. Rate products.", TK(7), 0.35),
 ("x", "It starts with a friendly message on WhatsApp or Telegram. We saw your profile. Work from home. Just rate products, and get paid every day.", [*TX("t7", W("it", -0.2)), C("t7", 1, W("friendly", 0.0))], 0.35),
 ("x", "You do ten easy tasks. Your balance goes up. Some people even get a small first payment, so they start to believe.", [C("t7", 2, W("ten", 0.0)), C("t7", 3, W("small", 0.0))], 0.4),
 ("x", "Then your account gets locked. To unlock it, you have to add your own money. Just a little.", [C("t7", 4, W("locked", 0.0))], 0.4),
 ("x", "So. Is this one real? Three. Two. One.", [S("quiz", "1", W("is", 0.0), snd="pop"), S("quiz", "0", W("one", 0.45, 1))], 0.4),
 ("x", "This is the trap.", [S("trap", "1", W("trap", -0.1), snd="buzz")], 0.8),
 ("x", "The US Federal Trade Commission calls it a task scam. The number on your screen was never real. And the money you add is gone.", [S("trap", "0", B(-0.1)), *G("s7_ftc_z", W("the", 0.0), True)], 0.35),
 ("x", "And if you've already paid one of these people, stop sending money today. Screenshot every message, call your bank, and report the account. And don't pay anyone who promises to get it back. That's usually the second trap.", [*TX("h7", W("and", -0.2)), C("h7", 1, W("stop", 0.0)), C("h7", 2, W("screenshot", 0.0)), C("h7", 3, W("bank", 0.0)), C("h7", 4, W("back", 0.0))], 0.45),
 ("x", "Did you notice? Site one also has tasks. So what's the difference?", [*TX("d7", W("did", -0.2)), C("d7", 1, W("difference", 0.0))], 0.4),
 ("x", "Real work pays you after you do it. A trap asks you to pay before you're paid.", [C("d7", 2, W("real", 0.0)), C("d7", 3, W("trap", 0.0))], 0.35),
 ("x", "So here's one rule to keep forever. Never pay to get paid. Not for training. Not for a badge. Not to unlock anything.", [C("d7", 4, W("never", 0.0))], 0.5),
], n=7, b1="", name="Rate products")
seg("f8", [
 ("t", "Site eight. Real jobs, with real clients.", TK(8), 0.3),
 ("x", "Upwork. Here, companies post work, and you apply: typing, customer support, bookkeeping, video editing, virtual assistant.", [*G("s8_home", W("upwork", -0.1), True)], 0.3),
 ("x", "It's free to join. But to apply, you use tokens, called Connects. The free plan may give you ten a month, and extra ones cost fifteen cents each.", [*G("s8_con_z", W("tokens", -0.2))], 0.35),
 ("x", "Wait. Isn't that paying to get paid? Good question. Nobody on Upwork can promise you the job for it. So use your free ones first, and don't waste them.", [*TX("b8", W("wait", -0.2)), C("b8", 1, W("free", 0.0))], 0.35),
 ("x", "How? Apply only to jobs posted today, that match exactly what you do, from a client with a verified payment method.", [C("b8", 2, W("today", 0.0)), C("b8", 3, W("verified", 0.0))], 0.3),
 ("x", "And don't start with, dear sir, I am hardworking. Everyone says that. Start with their problem.", [C("b8", 4, W("problem", 0.0))], 0.3),
 ("x", "Like this. You need two hundred receipts typed into Excel by Thursday. I did a sample of five for you, it's attached. I can start today.", [*TX("p8", W("like", -0.2)), C("p8", 1, W("receipts", 0.0)), C("p8", 2, W("sample", 0.0)), C("p8", 3, W("start", 0.0))], 0.35),
 ("x", "Three sentences. Their problem, your proof, your start date. Pause the video, and copy that.", [C("p8", 4, W("their", 0.0))], 0.5),
 ("x", "Upwork takes a fee, from zero to fifteen percent, and it shows you the fee before you accept. And in Nigeria, it can pay straight to your local bank, in naira.", [*G("s8_fee_z", W("fee", -0.2), True), *TX("c8", W("and", -0.2, 1)), C("c8", 1, W("nigeria", 0.0)), C("c8", 2, W("naira", 0.0)), DONE(7, W("naira", 0.2))], 0.5),
], n=8, b1="", name="Apply for real jobs")
seg("f9", [
 ("t", "Now the part everybody forgets. Getting the money.", TX("pay", B(-0.35)), 0.35),
 ("x", "Five of these seven websites pay through Payoneer. So that's the account to open first. You receive dollars in it, and then withdraw to your own bank.", [C("pay", 1, W("payoneer", 0.0)), *G("s9_home", W("you", -0.1), True)], 0.35),
 ("x", "Signing up is free. Keep your ID, your address and your bank details beside you, and type them exactly as they are written.", [], 0.3),
 ("x", "Three rules. Use the exact name on your ID, everywhere. Open one account only. And read the fees page before you withdraw, because small withdrawals can cost you more.", [*TX("pay", W("three", -0.2)), C("pay", 2, W("name", 0.0)), C("pay", 3, W("one", 0.0)), C("pay", 4, W("fees", 0.0))], 0.4),
 ("x", "So, which one is for you? If you can listen and type, GoTranscript. If you can speak well, Preply. If you have a skill, Fiverr or Upwork.", [*TX("who", W("so", -0.2)), C("who", 1, W("listen", 0.0)), C("who", 2, W("speak", 0.0)), C("who", 3, W("skill", 0.0))], 0.3),
 ("x", "If you have a good phone camera, Shutterstock. And if you have none of these yet, start with OneForma.", [C("who", 4, W("camera", 0.0)), C("who", 5, W("none", 0.0))], 0.5),
], n=9, b1="", name="Getting paid")
seg("f10", [
 ("t", "Here's your seven day plan.", TX("plan", B(-0.35)), 0.3),
 ("x", "Day one, pick one website. Only one. People who join eight usually finish none.", [C("plan", 1, W("pick", 0.0))], 0.3),
 ("x", "Day two, make a clean email address, and open your Payoneer account.", [C("plan", 2, W("clean", 0.0))], 0.3),
 ("x", "Day three, finish your profile. Real photo, real name, one clear sentence about what you do.", [C("plan", 3, W("finish", 0.0))], 0.3),
 ("x", "Days four and five, make three samples, or practise for the test.", [C("plan", 4, W("three", 0.0))], 0.3),
 ("x", "Days six and seven, send five careful applications, or publish your first gig.", [C("plan", 5, W("send", 0.0))], 0.3),
 ("x", "And when somebody says no, and somebody will, don't change websites. Change one thing in your profile, and send five more.", [], 0.35),
 ("x", "Will you earn in seven days? Maybe not. But in seven days, you'll be in the race. Most people never leave the comments.", [], 0.5),
], n=10, b1="", name="Your first 7 days")
seg("cta", [
 ("o", "Seven real websites, and one trap. Did you catch it? Tell me honestly in the comments.", [*TX("recap", B(-0.3)), S("rc", "4", W("seven", 0.2), snd="pop"), S("rc", "8", W("trap", 0.0), snd="pop")], 0.4),
 ("o", "Remember: a real website never asks you to pay to join. If anyone asks for money first, walk away. And next, I'll show you how to get a remote job, step by step, without paying anyone.", [S("rcn", "1", W("remember", 0.0), snd="ding"), S("rcn", "2", W("next", -0.1), snd="pop")], 0.35),
 ("o", "Know someone who's about to pay for an online job? Send them this video, before they send the money.", [], 0.35),
 ("o", "Save this, and follow {TM_diamond.|T M Diamond.}", []),
])
