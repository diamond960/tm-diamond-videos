# long/14 "Upwork from zero to your first withdrawal (Nigeria)" (landscape). Screens: captures/long14_01 (official Upwork pages, 2026-12-25).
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
HK = [{"y": 34, "h": '<span class="anton wh" style="font-size:92px">3 MESSAGES ON UPWORK</span>', "t": 0},
      {"y": 158, "h": '<span class="anton yel" style="font-size:176px">ONE IS A SCAM</span>', "t": 0.35}]
seg("hook", [
 ("i", "You just sent your first proposal on Upwork. Two days later, three messages land in your inbox. One is a real client. One can get your account closed for good. And one is a scam.", [S("tx", "wall", B(0.0))]),
 ("i", "Quick note before we start. This video is for education only. I'm not paid by Upwork, and nobody can promise you'll earn. It depends on your country, your time, your skills, and the work available.", [], 0.45),
 ("i", "Message A. A bakery wants a logo. They send you an offer on Upwork, and fund the first milestone before you start.", [C("of", 1, W("message", 0.0))], 0.3),
 ("i", "Message B. Great profile! Let's talk on WhatsApp, and I'll pay you outside Upwork, so you save the fee.", [C("of", 2, W("message", 0.0))], 0.3),
 ("i", "Message C. Data entry, forty dollars an hour, you're hired. Just pay twenty five dollars for your training kit first.", [C("of", 3, W("message", 0.0))], 0.4),
 ("i", "So which one can close your account, and which one is the scam? Pick your answers now. I'll show you near the end.", [], 0.45),
 ("i", "And one more guess. A client pays you one hundred dollars. How much of it reaches your bank account? Hold that number.", [], 0.45),
 ("i", "By the end, you'll go from zero to your first withdrawal, in eight steps. And you never pay anyone to get hired.", [], 0.45),
], hw="tx", hc={"x": 800, "y": 500, "z": 0.8175, "z2": 0.8175}, hbg=0.0, hk=HK,
   chips=["Join", "Profile", "Verify", "Connects", "Proposal", "Get paid", "The scam", "Withdraw", "7 days"])
seg("f1", [
 ("t", "Step one. Check that you can join.", TK(1), 0.3),
 ("x", "Upwork is a freelance marketplace, run by {Upwork Inc.,|Upwork Incorporated,} a company in the United States. Clients post jobs, freelancers send proposals, and the client pays through Upwork.", [*G("s1_home", W("upwork", -0.1), True)], 0.3),
 ("x", "Joining is free. Their help page on who can join says you must be eighteen years old, or the age of majority in your country, whichever is older.", [*G("s1_age_z", W("help", -0.3), True)], 0.35),
 ("x", "So if you're under eighteen, wait. Don't open an account in a parent's name.", [], 0.3),
 ("x", "Now the big question. Can you join from Nigeria? The same page lists the places that are not permitted to register, like Iran, North Korea and Cuba. Nigeria is not on that list.", [*G("s1_ban_z", W("same", -0.3), True)], 0.35),
 ("x", "And in the United States, you can join too. The rules are the same. Your real name, and your real country.", [], 0.3),
 ("x", "Here's what you need. A computer or a phone. An email address. A government {ID|I D} with your photo. And a phone with a working camera. You'll see why in step three.", [*TX("b1", W("heres", -0.2)), C("b1", 1, W("computer", 0.0)), C("b1", 2, W("email", 0.0)), C("b1", 3, W("government", 0.0)), C("b1", 4, W("camera", 0.0))], 0.3),
 ("x", "And one warning. Later, the bank account you withdraw to must match the name you verify on Upwork. So use your real name from day one.", [C("b1", 5, W("match", 0.0)), DONE(1, W("one", 0.0, 1))], 0.5),
], n=1, b1="", name="Can you join?")
seg("f2", [
 ("t", "Step two. Build a profile a client will actually click.", TK(2), 0.3),
 ("x", "Upwork's own guide for beginners lists what a profile needs, and it says it recommends completing one hundred percent of it.", [*G("s2_home", W("guide", -0.2), True)], 0.3),
 ("x", "First, a profile photo. The guide says a real photograph of yourself. Not a group photo, and not a digitally altered image.", [*G("s2_photo_z", W("first", -0.1), True)], 0.35),
 ("x", "Second, a profile title. A brief description of your experience and your most important skills.", [*G("s2_title_z", W("second", -0.1), True)], 0.3),
 ("x", "So not, hardworking freelancer. Write what you do. Like, logo designer for small businesses. Or, data entry and Excel cleanup.", [*TX("b2", W("so", -0.2)), C("b2", 1, W("hardworking", 0.0)), C("b2", 2, W("logo", 0.0)), C("b2", 3, W("data", 0.0))], 0.3),
 ("x", "Third, at least one skill tag. Pick the words a client would really type into the search box.", [C("b2", 4, W("skill", 0.0))], 0.3),
 ("x", "And at least one portfolio item. No clients yet? Make a sample. Design a logo for a made up bakery, upload it, and say clearly that it's a sample.", [*G("s2_port_z", W("portfolio", -0.3), True)], 0.35),
 ("x", "Then set your hourly rate. The guide says you can change it at any time, so don't freeze here. Pick a fair starting rate, and raise it as your reviews come in.", [*TX("c2", W("then", -0.2)), C("c2", 1, W("rate", 0.0)), C("c2", 2, W("change", 0.0)), C("c2", 3, W("raise", 0.0))], 0.3),
 ("x", "The same guide says a completed profile is required for the Rising Talent badge. So finish all of it, before you send a single proposal.", [C("c2", 4, W("rising", 0.0)), DONE(2, W("proposal", 0.0))], 0.5),
], n=2, b1="", name="Your profile")
seg("f3", [
 ("t", "Step three. Verify your identity.", TK(3), 0.3),
 ("x", "Upwork may ask you to verify when you take certain actions, like submitting a proposal. And until you verify, you can't submit proposals, accept direct offers, or withdraw your earnings.", [*G("s3_prop_z", W("upwork", -0.1), True)], 0.35),
 ("x", "Their help page says your {ID|I D} must include your photo, signature, name, date of birth, and address, unless it's a passport. Photocopies and temporary paper {IDs|I Ds} are not accepted.", [*G("s3_id_z", W("help", -0.3), True)], 0.35),
 ("x", "Then there's a short video call, or a phone photo, to confirm that the person on the {ID|I D} matches your profile photo. That's why you need a phone with a working camera, to scan a {QR|Q R} code.", [*TX("b3", W("then", -0.2)), C("b3", 1, W("video", 0.0)), C("b3", 2, W("matches", 0.0)), C("b3", 3, W("scan", 0.0))], 0.3),
 ("x", "And watch the clock. Once they ask, you have seven days to verify, or your account may be put on hold.", [*G("s3_days_z", W("watch", -0.2), True)], 0.35),
 ("x", "So have your {ID|I D} ready before your first proposal. And never send a photo of your {ID|I D} to a client in a chat. Verification happens inside Upwork, not with a stranger.", [*TX("b3", W("so", -0.2)), C("b3", 4, W("never", 0.0)), DONE(3, W("stranger", 0.0))], 0.5),
], n=3, b1="", name="Verify your {ID|I D}")
seg("f4", [
 ("t", "Step four. Connects, the tokens you spend to apply.", TK(4), 0.3),
 ("x", "To send a proposal, you spend Connects. Upwork's help page calls them virtual tokens that freelancers use to pursue work.", [*G("s4_home", W("upworks", -0.2), True)], 0.3),
 ("x", "The free Basic account includes ten Connects a month. Extra Connects cost fifteen cents each.", [*G("s4_free_z", W("free", -0.2), True), *G("s4_price_z", W("extra", -0.2))], 0.3),
 ("x", "And here's the catch. The help page says some new freelancers must first make a qualifying Connects purchase, or join Freelancer Plus, before they can use them.", [*G("s4_qual_z", W("help", -0.3))], 0.4),
 ("x", "Each job shows how many Connects it needs, and that number changes from job to job. So ten Connects might be one proposal, or a few. Read it before you click.", [*G("s4_base_z", W("each", -0.2))], 0.3),
 ("x", "Freelancer Plus is the paid plan, about twenty dollars a month, with one hundred Connects. You don't need it to start. Try the free plan first.", [*TX("b4", W("freelancer", -0.2)), C("b4", 1, W("twenty", 0.0)), C("b4", 2, W("need", 0.0))], 0.3),
 ("x", "Two more things. Connects expire one year after you get them. And replying to a client's invitation, or accepting a direct offer, costs no Connects at all.", [*G("s4_exp_z", W("expire", -0.3), True), *G("s4_inv_z", W("replying", -0.2))], 0.35),
 ("x", "So don't spray proposals at every job. Pick the few you can really do, and make each one count.", [*TX("b4", W("so", -0.2)), C("b4", 3, W("spray", 0.0)), DONE(4, W("count", 0.0))], 0.5),
], n=4, b1="", name="Connects")
seg("f5", [
 ("t", "You're halfway. So, which message can close your account, and which one is the scam?", TX("score", B(-0.35)), 0.35),
 ("x", "Write your two letters in the comments now, before I show you. No changing them later. And subscribe, so you don't miss the answer.", [], 0.45),
 ("x", "Step five. A proposal the client reads to the end.", [*TX("q5", W("step", -0.3))], 0.3),
 ("x", "Most proposals start with, Dear sir, I am the best person for this job. The client has read that line all day.", [*TX("b5", W("most", -0.2)), C("b5", 1, W("dear", 0.0))], 0.35),
 ("x", "Write three short parts instead. One, their problem, in their own words. Two, one sample that matches the job. Three, one smart question about the work.", [C("b5", 2, W("one", 0.0)), C("b5", 3, W("two", 0.0)), C("b5", 4, W("three", 0.0, 1))], 0.3),
 ("x", "Like this. You need a logo for a bakery that opens next month. Here's a logo I made for a sample bakery. Should yours feel modern, or traditional?", [*TX("p5", W("like", -0.2)), C("p5", 1, W("need", 0.0)), C("p5", 2, W("heres", 0.0)), C("p5", 3, W("should", 0.0))], 0.35),
 ("x", "Short, clear, and about them. Pause the video, and copy that shape. Then change it for every job.", [C("p5", 4, W("pause", 0.0))], 0.35),
 ("x", "And look at the screen before you send. Upwork shows you the freelancer service fee when you submit a proposal. The help page says the fee ranges from zero to fifteen percent per contract.", [*G("s5_fee_z", W("look", -0.2), True)], 0.35),
 ("x", "And once your contract begins, the fee is fixed, and won't change. Remember that number. You'll need it for the guess.", [*G("s5_fix_z", W("once", -0.2)), DONE(5, W("guess", 0.0))], 0.5),
], n=5, b1="", name="Your proposal")
seg("f6", [
 ("t", "Step six. How you really get paid.", TK(6), 0.3),
 ("x", "There are two kinds of contracts. Fixed price, and hourly.", [*TX("b6", W("there", -0.2)), C("b6", 1, W("fixed", 0.0)), C("b6", 2, W("hourly", 0.0))], 0.3),
 ("x", "Fixed price first. The help page says clients must fund each milestone or project upfront. So the money is set aside before you start.", [*G("s6_fund_z", W("help", -0.3), True)], 0.35),
 ("x", "When you finish, you submit the work. The client has fourteen days to approve it, or ask for changes. If there's no response within fourteen days, the funds are released automatically.", [*G("s6_14_z", W("when", -0.2))], 0.35),
 ("x", "Then the money moves to Pending, for a five day security hold. After that, you can withdraw it.", [*G("s6_hold_z", W("pending", -0.3))], 0.35),
 ("x", "Hourly is different. Hours are invoiced on Monday, the client can review until Friday, and in most cases you're paid ten days after the weekly billing period ends.", [*G("s6_hr_z", W("hourly", -0.2), True)], 0.35),
 ("x", "So your first hourly payment takes more than a week to arrive. That's normal. Don't panic.", [*TX("c6", W("so", -0.2)), C("c6", 1, W("week", 0.0))], 0.3),
 ("x", "And never start a fixed price job before the milestone is funded. If it isn't funded, you could be working for free.", [C("c6", 2, W("funded", 0.0)), DONE(6, W("free", 0.0))], 0.5),
], n=6, b1="", name="How you get paid")
seg("f7", [
 ("t", "Step seven. Now, the messages. Which one breaks the rules?", TX("show", B(-0.35)), 0.35),
 ("x", "Message B said, let's talk on WhatsApp, and I'll pay you outside Upwork, so you save the fee.", [C("show", 1, W("whatsapp", 0.0)), C("show", 2, W("outside", 0.0)), C("show", 3, W("save", 0.0))], 0.4),
 ("x", "So. Is this one safe? Three. Two. One.", [S("quiz", "1", W("is", 0.0), snd="pop"), S("quiz", "0", W("one", 0.45, 1))], 0.4),
 ("x", "This one can close your account.", [S("trap", "1", W("close", -0.1), snd="buzz")], 0.8),
 ("x", "Upwork's help page on circumvention says that sharing outside contact details before a contract starts, is against the rules.", [S("trap", "0", B(-0.1)), *G("s7_out_z", W("upworks", 0.0), True)], 0.35),
 ("x", "And getting paid outside Upwork violates the Terms of Service. Even asking for it counts, even if the request isn't completed.", [*G("s7_viol_z", W("getting", -0.2))], 0.35),
 ("x", "The result can be the loss of your badges, and in some cases, permanent closure of your Upwork account. After a contract has started, you can share contact info. Not before.", [*G("s7_close_z", W("result", -0.2))], 0.4),
 ("x", "Now message C. Pay twenty five dollars for your training kit first. That's the scam. Upwork's safety page says real clients will never request money upfront.", [*TX("rv", W("now", -0.2)), C("rv", 1, W("scam", 0.0)), *G("s7_safe_z", W("upworks", -0.2), True)], 0.4),
 ("x", "And message A? That's the real one. An offer on Upwork, with the milestone funded before you start. Accept it, do great work, and earn your first review.", [*TX("rv", W("and", -0.2)), C("rv", 2, W("real", 0.0)), C("rv", 3, W("review", 0.0))], 0.4),
 ("x", "And if you've already paid someone like this, contact your bank, or the app you used to send the money, today. And never pay anyone who promises to get it back.", [*TX("h7", W("and", -0.2)), C("h7", 1, W("bank", 0.0)), C("h7", 2, W("today", 0.0)), C("h7", 3, W("promises", 0.0)), DONE(7, W("back", 0.0))], 0.5),
], n=7, b1="", name="The scam")
seg("f8", [
 ("t", "Step eight. Your first withdrawal.", TK(8), 0.3),
 ("x", "Before you can withdraw, Upwork needs your tax form. For anyone outside the {US,|U S,} that's the {W-8BEN|W eight B E N} form. The help page says you must complete one before you can withdraw earnings.", [*G("s8_w8_z", W("before", -0.2), True)], 0.35),
 ("x", "If you skip it, Upwork may be required to withhold up to thirty percent of your future earnings. So fill it in, with your real details. In the {US,|U S,} it's a {W-9|W nine} form instead.", [*G("s8_30_z", W("skip", -0.3))], 0.35),
 ("x", "Now add a withdrawal method. For Nigeria, there's Direct to Local Bank. The help page lists {Nigeria (NGN),|Nigeria, N G N,} so it's paid into your own bank, in naira.", [*G("s8_ngn_z", W("now", -0.2), True)], 0.35),
 ("x", "The bank account name must match your verified name on Upwork. And a new withdrawal method becomes active in three days. So add it early, before your first payment clears.", [*G("s8_match_z", W("bank", -0.2)), *G("s8_3d_z", W("new", -0.2))], 0.35),
 ("x", "The fee is ninety nine cents for each withdrawal, plus any incoming fees from your bank. The minimum is five dollars or higher, depending on your location. And for Nigeria, the limit is three thousand dollars.", [*G("s8_fee_z", W("fee", -0.2)), *G("s8_min_z", W("minimum", -0.2)), *G("s8_ng_z", W("for", -0.2))], 0.35),
 ("x", "It arrives within four business days. There's also Payoneer, and other methods. Check the fees on your own withdrawal page before you choose.", [*G("s8_4d_z", W("arrives", -0.2))], 0.4),
 ("x", "So, the guess. A client pays one hundred dollars. The service fee is between zero and fifteen percent, so you keep between eighty five dollars and the full hundred. Then minus ninety nine cents to withdraw.", [*TX("m8", W("so", -0.2)), C("m8", 1, W("hundred", 0.0)), C("m8", 2, W("keep", 0.0)), C("m8", 3, W("minus", 0.0))], 0.4),
 ("x", "That's between eighty four dollars and one cent, and ninety nine dollars and one cent, before your bank's own fees. And you see your exact fee before you even send the proposal.", [C("m8", 4, W("between", 0.0)), DONE(8, W("proposal", 0.0))], 0.5),
], n=8, b1="", name="Your withdrawal")
seg("f9", [
 ("t", "Now a speed round. How old must you be to join?", TX("spd", B(-0.35)), 0.4),
 ("x", "Eighteen, or the age of majority where you live. What do you need to send a proposal? Connects, and a verified identity. And who pays who? The client pays you, through Upwork. Never the other way round.", [C("spd", 1, W("eighteen", 0.0)), C("spd", 2, W("connects", 0.0)), C("spd", 3, W("never", 0.0))], 0.4),
 ("x", "Now, here's your seven day plan.", [*TX("plan", W("now", -0.3))], 0.3),
 ("x", "Day one. Sign up with your real name, and fill in your photo, your title, and your skills.", [C("plan", 1, W("sign", 0.0))], 0.3),
 ("x", "Day two. Make one portfolio sample, and upload it.", [C("plan", 2, W("sample", 0.0))], 0.3),
 ("x", "Day three. Get your {ID|I D} ready, and add your tax form and your bank.", [C("plan", 3, W("ready", 0.0))], 0.3),
 ("x", "Days four to six. Read new jobs every day, and send a few careful proposals, only to jobs you can really do.", [C("plan", 4, W("careful", 0.0))], 0.3),
 ("x", "Day seven. Answer real clients on Upwork, and ignore anyone who wants WhatsApp, or wants your money.", [C("plan", 5, W("ignore", 0.0))], 0.35),
 ("x", "Will you get hired in seven days? Maybe not. Many freelancers send a lot of proposals before the first yes. But you'll be set up the right way, and ready to get paid.", [], 0.5),
], n=9, b1="", name="Your 7 days")
seg("cta", [
 ("o", "Three messages. One real, one that can close your account, and one scam. Did you get both letters right? Tell me honestly in the comments.", [*TX("recap", B(-0.3)), S("rc", "3", W("three", 0.2), snd="pop")], 0.4),
 ("o", "Remember: a real app never asks you to pay to join. If anyone asks for money first, walk away. And next, I'll show you Fiverr, and how to set up a gig that gets orders.", [S("rcn", "1", W("remember", 0.0), snd="ding"), S("rcn", "2", W("next", -0.1), snd="pop")], 0.35),
 ("o", "Know someone who keeps saying they'll start freelancing next month? Send them this, before next month comes again.", [], 0.35),
 ("o", "Save this, and follow {TM_diamond.|T M Diamond.}", []),
])
