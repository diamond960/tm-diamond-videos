# long/13 "How to get a remote job, step by step, without paying anyone" (landscape). Screens: captures/long13_01.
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
HK = [{"y": 34, "h": '<span class="anton wh" style="font-size:92px">3 REMOTE JOB OFFERS</span>', "t": 0},
      {"y": 158, "h": '<span class="anton yel" style="font-size:176px">ONE IS A SCAM</span>', "t": 0.35}]
seg("hook", [
 ("i", "Three remote job offers just landed in your inbox. All three say you can work from home. One of them is a scam.", [S("tx", "wall", B(0.0))]),
 ("i", "Quick note before we start. This video is for education only. I'm not paid by any of these websites, and nobody can promise you a job. It depends on your country, your skills, and the work available.", [], 0.45),
 ("i", "Offer A. Customer support, anywhere in the world, and you apply on the company's own website.", [C("of", 1, W("offer", 0.0))], 0.3),
 ("i", "Offer B. Virtual assistant. You're hired after one chat interview, and they'll send you a cheque to buy your laptop.", [C("of", 2, W("offer", 0.0))], 0.3),
 ("i", "Offer C. Social media assistant, good pay, United States only.", [C("of", 3, W("offer", 0.0))], 0.4),
 ("i", "So which one is the scam? And which one can you really apply for from Nigeria? Pick your answer now. I'll show you near the end.", [], 0.5),
 ("i", "By the end, you'll know where to search, how to write a CV that gets replies, how to pass the interview, and the one rule that keeps your money safe. Eight steps. And you never pay anyone.", [], 0.45),
], hw="tx", hc={"x": 800, "y": 500, "z": 0.8175, "z2": 0.8175}, hbg=0.0, hk=HK,
   chips=["Location", "WWR", "Himalayas", "Remotive", "Your CV", "Message", "Interview", "The scam", "7 days"])
seg("f1", [
 ("t", "Step one. Read the one line that decides everything.", TK(1), 0.3),
 ("x", "Most people open a remote job, look at the salary, and apply. Then they never hear back. Here's why.", [*TX("b1", W("most", -0.2)), C("b1", 1, W("salary", 0.0))], 0.3),
 ("x", "Every remote job has a location line. Remote, United States. Remote, Europe. Or remote, anywhere.", [C("b1", 2, W("location", 0.0)), C("b1", 3, W("anywhere", 0.0))], 0.3),
 ("x", "Remote only means you don't go to an office. It doesn't mean the company can hire you from any country.", [C("b1", 4, W("office", 0.0))], 0.3),
 ("x", "Often it's about tax, the law, or how they pay people. So if it says US only, and you live in Lagos, your application is finished before anyone reads it.", [*TX("c1", W("often", -0.2)), C("c1", 1, W("tax", 0.0)), C("c1", 2, W("finished", 0.0))], 0.35),
 ("x", "So look for these words. Anywhere. Worldwide. Or a region that includes you, like E M E A, which means Europe, the Middle East and Africa.", [C("c1", 3, W("anywhere", 0.0)), C("c1", 3, W("region", 0.0))], 0.3),
 ("x", "And hybrid means some days in the office. So a hybrid job is not for you, unless you live in that city.", [C("c1", 4, W("hybrid", 0.0))], 0.3),
 ("x", "Nigeria is on West Africa Time, one hour ahead of G M T. Write that on your CV, so a company in London or Berlin can see that you work their hours.", [C("c1", 5, W("west", 0.0))], 0.3),
 ("x", "And one more thing. Many companies abroad hire you as a contractor, not as an employee. That can mean no pension and no paid leave from them, and you handle your own tax. So always ask which one it is, before you sign.", [*TX("k1", W("and", -0.2)), C("k1", 1, W("contractor", 0.0)), C("k1", 2, W("pension", 0.0)), C("k1", 3, W("ask", 0.0)), DONE(1, W("sign", 0.0))], 0.5),
], n=1, b1="", name="The location line")
seg("f2", [
 ("t", "Step two. Search where real companies post.", TK(2), 0.3),
 ("x", "The first website is We Work Remotely. It's a job board. It doesn't hire you itself. Companies post their remote jobs there, and you apply to them.", [*G("s2_home", W("first", -0.1), True)], 0.3),
 ("x", "You can use it on your phone or your computer. Its help page says that to browse and apply, you need to create an account. The Basic account is free.", [*G("s2_plans_z", W("help", -0.3), True)], 0.3),
 ("x", "It also sells paid plans, from fourteen ninety five a month, and the Pro plan adds unlimited applications. So on the free account, choose your jobs carefully. Start free, and only pay later if you really decide it helps you.", [*TX("m2", W("it", -0.2)), C("m2", 1, W("fourteen", 0.0)), C("m2", 2, W("unlimited", 0.0)), C("m2", 3, W("carefully", 0.0))], 0.35),
 ("x", "Open a category, like customer support. Now look at the small tag on each job.", [*G("s2_cat", W("open", -0.1)), *G("s2_tag_z", W("tag", -0.3), True)], 0.3),
 ("x", "Their help page says it clearly. If you see Anywhere in the World, or the region you're able to work from, you can apply. That's step one again.", [*G("s2_faq_z", W("help", -0.3), True)], 0.35),
 ("x", "If the tag says USA only, or Europe only, skip it, even if the job looks perfect.", [], 0.3),
 ("x", "When you click Apply for this position, it sends you to the company's own website, its hiring system, or an email address. A real company has a real way to apply.", [*TX("b2", W("when", -0.2)), C("b2", 1, W("apply", 0.0)), C("b2", 2, W("website", 0.0))], 0.3),
 ("x", "And the same page lists the warning signs. A very unprofessional post. A crazy high salary for a vague job. Or a request for your confidential information.", [*G("s2_warn_z", W("warning", -0.3), True)], 0.35),
 ("x", "No reply yet? Their page says two weeks is the normal time to wait before you follow up. One short, polite email. That's it.", [*TX("b2", W("no", -0.2)), C("b2", 3, W("two", 0.0)), DONE(2, W("thats", 0.0))], 0.5),
], n=2, b1="", name="We Work Remotely")
seg("f3", [
 ("t", "Step three. Filter jobs by your own country.", TK(3), 0.3),
 ("x", "The second website is Himalayas. It's another remote job board, and this one lets you open jobs by country.", [*G("s3_home", W("second", -0.1), True)], 0.3),
 ("x", "Its own guide says browsing jobs, creating an account, applying, and tracking your applications are all completely free. No hidden fees, and no credit card.", [*G("s3_free_z", W("guide", -0.3), True)], 0.35),
 ("x", "It also offers an optional paid plan called Plus, nine dollars a month, for extra tools like practice interviews. The same guide says you never need to pay to search for jobs or to apply.", [*G("s3_plus", W("optional", -0.2))], 0.35),
 ("x", "Here's how to start. Sign up with your email or your Google account. Upload your CV, and it can fill in your profile for you.", [*TX("b3", W("heres", -0.2)), C("b3", 1, W("email", 0.0)), C("b3", 2, W("upload", 0.0))], 0.3),
 ("x", "Then add your city and country. The guide says it's used for time zone matching.", [*G("s3_tz_z", W("then", -0.1), True)], 0.3),
 ("x", "And under working permits, fill in the countries where you're authorised to work. Be honest. Only your real country.", [*G("s3_auth_z", W("working", -0.3), True)], 0.35),
 ("x", "Then browse by country, and pick Nigeria. Or open the worldwide page, for jobs with no country limit at all.", [C("b3", 3, W("country", 0.0))], 0.3),
 ("x", "But here's the catch. Even on the Nigeria page, open each job and read its own location line. Some still say Europe only, or the Americas. Step one never stops.", [*TX("c3", W("but", -0.2)), C("c3", 1, W("open", 0.0)), C("c3", 2, W("europe", 0.0)), DONE(3, W("stops", 0.0))], 0.5),
], n=3, b1="", name="Himalayas")
seg("f4", [
 ("t", "Step four. A third website, and a lesson about scammers.", TK(4), 0.3),
 ("x", "The third website is Remotive. Its free public website lists remote jobs that you can open, and apply to.", [*G("s4_home", W("third", -0.1), True)], 0.3),
 ("x", "When you click a job, it takes you to the company's own careers page. Remotive says it isn't part of the hiring.", [*TX("b4", W("when", -0.2)), C("b4", 1, W("careers", 0.0)), C("b4", 2, W("hiring", 0.0))], 0.3),
 ("x", "It also sells a paid option, called the Accelerator, that unlocks more jobs, filters and alerts. Again, it's your choice. Use the free website first.", [C("b4", 3, W("accelerator", 0.0))], 0.35),
 ("x", "Now, read this. Somebody sends you a text. Hi, I'm a recruiter from Remotive, I have a job for you.", [*TX("t4", W("now", -0.2)), C("t4", 1, W("text", 0.0))], 0.4),
 ("x", "Remotive's own help page answers that question, and the answer is: No, that's a scam.", [*G("s4_scam_z", W("help", -0.3), True)], 0.4),
 ("x", "It says it's a job board. It doesn't recruit, and it never contacts candidates by phone, text, or email.", [*G("s4_never_z", W("never", -0.3), True)], 0.35),
 ("x", "So when a stranger says, I'm from a famous job website, the website itself is telling you: that wasn't us. Close the chat.", [*TX("t4", W("so", -0.2)), C("t4", 2, W("famous", 0.0)), C("t4", 3, W("close", 0.0))], 0.35),
 ("x", "And if anyone who calls himself a recruiter asks you for money, for any reason at all, that's your answer.", [C("t4", 4, W("money", 0.0)), DONE(4, W("answer", 0.0))], 0.5),
], n=4, b1="", name="Remotive")
seg("f5", [
 ("t", "You're halfway. So, which offer is the scam? A, B, or C?", TX("score", B(-0.35)), 0.35),
 ("x", "Write your letter in the comments now, before I show you. No changing it later. And subscribe, so you don't miss the next step.", [], 0.45),
 ("x", "Step five. A CV that gets a reply.", [*TX("q5", W("step", -0.3))], 0.3),
 ("x", "Keep it to one page. At the top, your name, your email, your city, and your time zone. Lagos, Nigeria. West Africa Time.", [*TX("b5", W("keep", -0.2)), C("b5", 1, W("one", 0.0)), C("b5", 2, W("zone", 0.0))], 0.3),
 ("x", "Then, don't list duties. List results. Not, I answered customer messages. But, I answered about forty customer chats a day, and solved most of them the first time.", [C("b5", 3, W("results", 0.0))], 0.35),
 ("x", "Now the trick most people miss. Open the job post, and use its key words in your CV, but only if they're true for you. If it says Zendesk, and you've really used Zendesk, write Zendesk.", [C("b5", 4, W("key", 0.0))], 0.3),
 ("x", "Some companies use software that looks for those words before a person ever reads your CV.", [], 0.3),
 ("x", "No experience yet? Make one small sample. Answer three practice customer emails, or clean up a messy spreadsheet. Put the link on your CV.", [*TX("c5", W("no", -0.2)), C("c5", 1, W("sample", 0.0)), C("c5", 2, W("link", 0.0))], 0.3),
 ("x", "And use the same name, the same photo, and the same story on your LinkedIn profile. Recruiters check.", [C("c5", 3, W("linkedin", 0.0))], 0.3),
 ("x", "Then save it as a PDF, with your name in the file name. Not, CV final, final, version two.", [C("c5", 4, W("pdf", 0.0)), DONE(5, W("two", 0.0))], 0.5),
], n=5, b1="", name="Your CV")
seg("f6", [
 ("t", "Step six. The message that goes with it.", TK(6), 0.3),
 ("x", "Most applications start with, Dear sir, I am hardworking and passionate. Everybody writes that. Nobody remembers it.", [*TX("b6", W("most", -0.2)), C("b6", 1, W("dear", 0.0))], 0.35),
 ("x", "Write three short lines instead. One, what they need, in their own words. Two, your proof, a link to your sample. Three, when you can work, in their time.", [C("b6", 2, W("one", 0.0)), C("b6", 3, W("two", 0.0)), C("b6", 4, W("three", 0.0, 1))], 0.3),
 ("x", "Like this. You need someone to answer customer emails during US mornings. Here are three sample replies I wrote for your product. I'm in Lagos, and I can work nine to five, New York time.", [*TX("p6", W("like", -0.2)), C("p6", 1, W("need", 0.0)), C("p6", 2, W("sample", 0.0)), C("p6", 3, W("lagos", 0.0))], 0.35),
 ("x", "Pause the video, and copy that shape. Then change it for every job. Ten careful applications beat a hundred copied ones.", [C("p6", 4, W("pause", 0.0))], 0.35),
 ("x", "And keep a simple list. The company, the date, and the link. After two weeks, one polite follow up. Then move on, and keep going.", [*TX("c6", W("and", -0.2)), C("c6", 1, W("list", 0.0)), C("c6", 2, W("two", 0.0)), C("c6", 3, W("move", 0.0)), DONE(6, W("going", 0.0))], 0.5),
], n=6, b1="", name="Your message")
seg("f7", [
 ("t", "Step seven. The interview.", TK(7), 0.3),
 ("x", "A real remote company will usually talk to you on a video call. Camera on. A quiet room. Test your internet and your headphones the day before.", [*TX("b7", W("a", -0.2)), C("b7", 1, W("video", 0.0)), C("b7", 2, W("test", 0.0))], 0.3),
 ("x", "They'll ask, tell me about yourself. Answer in three parts. What you do. One result you're proud of. And why this job.", [*TX("m7", W("theyll", -0.2)), C("m7", 1, W("what", 0.0)), C("m7", 2, W("result", 0.0)), C("m7", 3, W("why", 0.0))], 0.3),
 ("x", "Some will give you a small test task. That's normal. But it should be small. If the test is a whole week of free work, ask questions first.", [*TX("c7", W("some", -0.2)), C("c7", 1, W("small", 0.0)), C("c7", 2, W("week", 0.0))], 0.35),
 ("x", "And at the end, you ask questions too. Who will I report to? How will I be paid, and in what currency? Is this a contract, or is it employment?", [*TX("a7", W("and", -0.2)), C("a7", 1, W("report", 0.0)), C("a7", 2, W("currency", 0.0)), C("a7", 3, W("contract", 0.0))], 0.3),
 ("x", "Get the answers in writing, in a contract, before you start work. A real company is happy to send it.", [C("a7", 4, W("writing", 0.0))], 0.35),
 ("x", "One more tip. If your internet cuts out in the middle of the call, don't panic. Send a short message straight away, and ask to continue. Keep your phone hotspot ready as a backup.", [C("b7", 3, W("hotspot", 0.0)), DONE(7, W("backup", 0.0))], 0.5),
], n=7, b1="", name="The interview")
seg("f8", [
 ("t", "Step eight. Now, the scam. Was it A, B, or C?", TX("show", B(-0.35)), 0.35),
 ("x", "Offer B said: you're hired after one chat interview. We'll send you a cheque. Deposit it, buy your laptop from our supplier, and send back the rest.", [C("show", 1, W("hired", 0.0)), C("show", 2, W("cheque", 0.0)), C("show", 3, W("send", 0.0, 1))], 0.4),
 ("x", "So. Is this one real? Three. Two. One.", [S("quiz", "1", W("is", 0.0), snd="pop"), S("quiz", "0", W("one", 0.45, 1))], 0.4),
 ("x", "This is the scam.", [S("trap", "1", W("scam", -0.1), snd="buzz")], 0.8),
 ("x", "The US Federal Trade Commission says it plainly. If an offer includes depositing a check, and then using some of the money for any reason, that's a scam. Walk away.", [S("trap", "0", B(-0.1)), *G("s8_chk_z", W("the", 0.0), True)], 0.35),
 ("x", "Here's what happens. The cheque looks fine in your account. Then it bounces, and the bank wants that money back from you. And the money you sent to their supplier is gone.", [*TX("h8", W("heres", -0.2)), C("h8", 1, W("fine", 0.0)), C("h8", 2, W("bounces", 0.0)), C("h8", 3, W("gone", 0.0))], 0.4),
 ("x", "The same page says honest employers will never ask you to pay to get a job. Not for training. Not for a starter kit. Not for a certificate.", [*G("s8_pay_z", W("same", -0.2), True)], 0.4),
 ("x", "And offer C? Not a scam. Just not for you. United States only. Skip it, and don't use a fake address. Offer A was the real one. Anywhere in the world, on the company's own website.", [*TX("rv", W("and", -0.2)), C("rv", 1, W("c", 0.0)), C("rv", 2, W("real", 0.0))], 0.4),
 ("x", "And if you've already paid one of these people, contact your bank, or the app you used to send the money, today. Report it, and ask them to reverse it if they can. And never pay anyone who promises to get it back.", [*TX("h8b", W("and", -0.2)), C("h8b", 1, W("bank", 0.0)), C("h8b", 2, W("reverse", 0.0)), C("h8b", 3, W("promises", 0.0)), DONE(8, W("back", 0.0))], 0.5),
], n=8, b1="", name="The scam")
seg("f9", [
 ("t", "First, a speed round. Where do you check if you can apply?", TX("spd", B(-0.35)), 0.4),
 ("x", "The location line. Where do you search? We Work Remotely, Himalayas, and Remotive. And who pays who? They pay you. Never the other way round.", [C("spd", 1, W("location", 0.0)), C("spd", 2, W("search", 0.0)), C("spd", 3, W("never", 0.0))], 0.4),
 ("x", "Now, here's your seven day plan.", [*TX("plan", W("now", -0.3))], 0.3),
 ("x", "Day one. Fix your CV. One page, your time zone, and results, not duties.", [C("plan", 1, W("fix", 0.0))], 0.3),
 ("x", "Day two. Make one small sample, and put the link on your CV.", [C("plan", 2, W("sample", 0.0))], 0.3),
 ("x", "Day three. Open free accounts on We Work Remotely and Himalayas, and save Remotive in your browser.", [C("plan", 3, W("free", 0.0))], 0.3),
 ("x", "Days four to six. Send ten careful applications, only to jobs that say anywhere, worldwide, or your region.", [C("plan", 4, W("ten", 0.0))], 0.3),
 ("x", "Day seven. Write down every application, and set a reminder to follow up in two weeks.", [C("plan", 5, W("reminder", 0.0))], 0.35),
 ("x", "Will you get a job in seven days? Probably not. Most people send a lot of applications before one says yes. But in seven days, you'll be doing it the right way. And that's how it starts.", [], 0.5),
], n=9, b1="", name="Your 7 days")
seg("cta", [
 ("o", "Three offers. One real, one not for you, and one scam. Did you pick the right letter? Tell me honestly in the comments.", [*TX("recap", B(-0.3)), S("rc", "3", W("three", 0.2), snd="pop")], 0.4),
 ("o", "Remember: a real job never asks you to pay to join. If anyone asks for money first, walk away. And next, I'll show you Upwork, from zero to your first withdrawal in Nigeria.", [S("rcn", "1", W("remember", 0.0), snd="ding"), S("rcn", "2", W("next", -0.1), snd="pop")], 0.35),
 ("o", "Know someone who sends CVs every day and never hears back? Send them this, before they send another one.", [], 0.35),
 ("o", "Save this, and follow {TM_diamond.|T M Diamond.}", []),
])
