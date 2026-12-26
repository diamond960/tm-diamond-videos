# long/16 "Is Mercor Legit? Full guide for Nigerians" (landscape). Real screens: talent.docs.mercor.com, work.mercor.com/explore, mercor.com (2026-12-26).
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
HK = [{"y": 34, "h": '<span class="anton wh" style="font-size:92px">366 DOLLAR JOBS</span>', "t": 0},
      {"y": 158, "h": '<span class="anton yel" style="font-size:112px">HOW MANY NAME NIGERIA?</span>', "t": 0}]
seg("hook", [
 ("i", "Mercor has [366|three hundred and sixty six] open jobs today, priced in dollars. Guess how many name Nigeria. One.", [S("tx", "wall", B(0.0)), C("of", 1, W("one", 0.0))]),
 ("i", "[148|one hundred and forty eight] jobs name other countries. But [217|two hundred and seventeen] name no country at all. That's the group to look at, and it hides a trap.", [C("of", 2, W("hundred", 0.0)), C("of", 3, W("seventeen", 0.0))], 0.3),
 ("i", "Quick note. This video is for education only. I'm not paid by Mercor, and nobody can promise you'll be hired, or how much you'll earn. It depends on your country, your skills, your time, and the work available.", [], 0.35),
 ("i", "And there's a second surprise. The dollars don't reach your Nigerian bank as dollars. I'll show you the page that says it, what went wrong at Mercor this month, and my honest verdict.", [], 0.4),
], hw="tx", hc={"x": 800, "y": 500, "z": 0.8175, "z2": 0.8175}, hbg=0.0, hk=HK,
   chips=["Legit?", "Nigeria", "Jobs", "Account", "Interview", "ID", "Money", "Verdict"])
seg("f1", [
 ("t", "First, is Mercor even a real company?", TK(1), 0.25),
 ("x", "Yes. It's a California company that hires people to teach and test artificial intelligence. You write answers, check answers, and explain why one is wrong.", [*G("s1_exp", W("yes", -0.1), True)], 0.3),
 ("x", "Its own website claims more than [$4 million|four million dollars] a day in payouts. In November, it was reported to be worth [$20 billion|twenty billion dollars.]", [*TX("co", W("its", -0.2)), C("co", 1, W("four", 0.0)), C("co", 2, W("twenty", 0.0))], 0.3),
 ("x", "But real doesn't mean safe from trouble. This is what happened this year.", [*TX("bad", W("but", -0.2))], 0.3),
 ("x", "In March, hackers got into its systems. Mercor says a very limited subset of its experts had sensitive information affected.", [C("bad", 1, W("march", 0.0))], 0.3),
 ("x", "In late November, a second attack. The [CEO|C E O] confirmed that some customers paused their projects.", [C("bad", 2, W("november", 0.0))], 0.3),
 ("x", "Then, on December [18,|eighteenth,] Business Insider reported that workers on one project, called Dawn, had missing pay. For some, it dropped to zero. Mercor apologized, and said the payments had started.", [C("bad", 3, W("december", 0.0)), C("bad", 4, W("apologized", 0.0))], 0.3),
 ("x", "So it's not a fake company. But your data, or your project, can have a very bad week. Keep that for the verdict.", [DONE(1, W("verdict", 0.0))], 0.45),
], n=1, b1="", name="Is it real?")
seg("f2", [
 ("t", "Can you even join from Nigeria?", TK(2), 0.25),
 ("x", "Yes. This is Mercor's list of supported countries, and Nigeria is on it. So are Ghana and South Africa. Kenya is on the unsupported list today.", [*G("s2_ng_z", W("this", -0.2), True)], 0.35),
 ("x", "But being on that list only means they can pay you. Each job still decides who can apply. Remember that.", [*TX("two", W("but", -0.2)), C("two", 1, W("pay", 0.0)), C("two", 2, W("apply", 0.0))], 0.35),
 ("x", "And please, no [VPN|V P N] to look like you're in America. It's on Mercor's list of things you must not do, and it can cost you the account.", [*G("s2_vpn_z", W("and", -0.2), True), DONE(2, W("account", 0.0))], 0.45),
], n=2, b1="", name="Nigeria")
seg("f3", [
 ("t", "Now the part that can save you weeks. Which jobs are really open to you?", TK(3), 0.25),
 ("x", "Go to [work.mercor.com/explore.|work dot mercor dot com, slash explore.] You can read every job without an account.", [*G("s3_explore", W("go", -0.2), True)], 0.3),
 ("x", "Now, the [217|two hundred and seventeen] with no country. This is the trap. No country does not mean open to everyone.", [*TX("trapp", W("now", -0.2))], 0.3),
 ("x", "About [70|seventy] want another language, like Korean or Hindi. [18|Eighteen] say you must own a MacBook. And at least five say [US|U S] based, or United States, inside the text, where you'd miss it.", [C("trapp", 1, W("seventy", 0.0)), C("trapp", 2, W("eighteen", 0.0)), C("trapp", 3, W("five", 0.0))], 0.3),
 ("x", "So read the whole page before you apply. It takes two minutes.", [C("trapp", 4, W("read", 0.0))], 0.35),
 ("x", "So which ones fit? Generalist Expert, [$40 to $70|forty to seventy dollars] an hour, and no special degree needed.", [*G("s3_gen_z", W("generalist", -0.2), True)], 0.3),
 ("x", "Are you a teacher? Education and Training Expert. Listed at [$30 to $85.|thirty to eighty five.]", [*G("s3_edu_z", W("are", -0.2))], 0.25),
 ("x", "Good with Word, Excel and PowerPoint? Office and Productivity Software Expert. [$60 to $70.|Sixty to seventy.]", [*G("s3_off_z", W("good", -0.2))], 0.3),
 ("x", "But read all three slowly. Each one says it's a standing listing, not a specific job opening. You join a pool, and wait. Mercor says a match can take a week, or several months.", [*G("s3_gen2_z", W("but", -0.2))], 0.4),
 ("x", "A real opening looks like this one, for accountants. [$95|Ninety five dollars] an hour. [US|U S] preferred, but open worldwide. It asks for three years of experience.", [*G("s3_acc_z", W("a", -0.2))], 0.35),
 ("x", "These are posted rates, not promises. And today, I found no Yoruba, Hausa or Igbo jobs at all.", [*TX("rate", W("these", -0.2)), C("rate", 1, W("posted", 0.0)), C("rate", 2, W("yoruba", 0.0)), DONE(3, W("all", 0.0))], 0.45),
], n=3, b1="", name="The right job")
seg("f4", [
 ("t", "Found one? Then make your account, the right way.", TK(4), 0.25),
 ("x", "Sign up with your email, and a real phone number. Internet numbers don't work.", [*G("s4_voip_z", W("internet", -0.3), True)], 0.3),
 ("x", "And only one account. If you forget your login, recover it. Don't open another one.", [*G("s4_one_z", W("only", -0.2), True)], 0.3),
 ("x", "Next, your resume. Put the skill that job asks for at the top, with one real example. Like, I graded two hundred student essays a term. If it isn't true, leave it out, because your ID and your background can be checked.", [*TX("cv", W("next", -0.2)), C("cv", 1, W("top", 0.0)), C("cv", 2, W("graded", 0.0)), C("cv", 3, W("true", 0.0))], 0.35),
 ("x", "Then open Explore, choose the job, and click Apply.", [*G("s4_apply_z", W("then", -0.2), True), DONE(4, W("apply", 0.0))], 0.45),
], n=4, b1="", name="Your account")
seg("f5", [
 ("t", "Next, a computer interviews you.", TK(5), 0.25),
 ("x", "No human on the call. An [AI|A I] asks the questions, and listens to your answers. Mercor says most interviews take about twenty minutes. Use a quiet room, and a computer.", [*TX("iv", B(-0.1)), C("iv", 1, W("asks", 0.0)), C("iv", 2, W("twenty", 0.0)), C("iv", 3, W("quiet", 0.0))], 0.3),
 ("x", "This is the good news. There's a practice interview, and you can take it as many times as you like.", [*G("s5_prac_z", W("practice", -0.3), True)], 0.3),
 ("x", "So practice first. Because in the real one, you can retake it, but hiring managers can see how many times you did.", [*G("s5_ret_z", W("hiring", -0.3), True)], 0.35),
 ("x", "And use this shape for every answer. The problem. What you did. What changed. Short, and true.", [*TX("ans", W("and", -0.2)), C("ans", 1, W("problem", 0.0)), C("ans", 2, W("did", 0.0)), C("ans", 3, W("changed", 0.0))], 0.35),
 ("x", "Some jobs add a written test. Don't open ChatGPT. Mercor's rules say no [AI|A I] tools for your answers.", [*G("s5_ai_z", W("dont", -0.2), True), DONE(5, W("answers", 0.0))], 0.45),
], n=5, b1="", name="AI interview")
seg("f6", [
 ("t", "You got an offer? Now they check who you are.", TK(6), 0.25),
 ("x", "You upload a government ID, and record a short selfie video. A passport, a national ID, or a driver's license.", [*G("s6_idv_z", W("you", -0.1), True)], 0.35),
 ("x", "And here's something many beginners don't expect. On hourly work, a tracker runs on your computer. It may take screenshots of your screen.", [*G("s6_shots_z", W("tracker", -0.4), True)], 0.35),
 ("x", "So close your bank, your messages, and your private photos, before you press start.", [*TX("priv", W("so", -0.2)), C("priv", 1, W("bank", 0.0)), C("priv", 2, W("messages", 0.0)), C("priv", 3, W("photos", 0.0))], 0.3),
 ("x", "And the tracker doesn't run on a phone or a Chromebook. You need a real Windows or Mac computer.", [*G("s6_chrome_z", W("and", -0.2), True), DONE(6, W("computer", 0.0))], 0.45),
], n=6, b1="", name="ID and tracking")
seg("f7", [
 ("t", "Now, the money.", TK(7), 0.25),
 ("x", "Mercor says all its contracts are in [US|U S] dollars.", [*G("s7_ctr_z", B(0.0), True)], 0.25),
 ("x", "So what lands in your Nigerian bank? Dollars, or naira? Three. Two. One.", [S("quiz", "1", W("dollars", 0.0), snd="pop"), S("quiz", "0", W("one", 0.45))], 0.3),
 ("x", "Naira.", [S("trap", "1", W("naira", -0.1), snd="buzz")], 0.9),
 ("x", "Mercor's own help page asks, can I get paid in [USD|U S D] if I am in another country? The answer is no. Outside the [US,|U S,] you're paid in your local currency, converted for you.", [S("trap", "0", B(-0.1)), *G("s7_usd_z", W("mercors", 0.0), True)], 0.35),
 ("x", "And the bank account must be yours. Not your cousin's. Not a business account.", [*G("s7_name_z", W("and", -0.2))], 0.3),
 ("x", "Debit cards, prepaid cards and digital wallets aren't supported either.", [*G("s7_bank_z", W("debit", -0.2))], 0.3),
 ("x", "When does it come? Mercor releases pay by the end of Wednesday, for the week before.", [*G("s7_wed_z", W("mercor", -0.2))], 0.3),
 ("x", "But your very first payout is held for seven days.", [*G("s7_hold_z", W("but", -0.2))], 0.35),
 ("x", "So let's do the math. Ten hours, at [$40|forty dollars] an hour. That's [$400|four hundred dollars,] before tax. It lands as naira, at that day's rate, and the first one can take a few weeks. So don't plan this month's rent on it.", [*TX("m7", W("so", -0.2)), C("m7", 1, W("ten", 0.0)), C("m7", 2, W("four", 0.0)), C("m7", 3, W("naira", 0.0)), C("m7", 4, W("rent", 0.0)), DONE(7, W("rent", 0.3))], 0.45),
], n=7, b1="", name="The money")
seg("f8", [
 ("t", "One danger left, before my verdict. The fake Mercor.", TK(8), 0.25),
 ("x", "One man told a reporter he was offered [$90|ninety dollars] an hour, in Mercor's name. He couldn't find the job on the website, so he asked Mercor's support. They confirmed it was fake.", [*TX("fake", W("one", -0.2)), C("fake", 1, W("ninety", 0.0)), C("fake", 2, W("confirmed", 0.0))], 0.35),
 ("x", "So do what he did. If the job isn't on Mercor's own site, it isn't real. And a real job never asks you to pay to join. If anyone wants a fee, crypto, or your password, walk away.", [C("fake", 3, W("isnt", 0.0)), C("fake", 4, W("never", 0.0))], 0.4),
 ("x", "So, is Mercor legit? Yes. It's a real company, and Nigeria is on its payment list.", [*TX("recap", W("so", -0.2)), C("rc", 1, W("yes", 0.0))], 0.35),
 ("x", "Is it easy money? No. Few jobs fit, projects can stop overnight, and your data carries some risk.", [C("rc", 2, W("no", 0.0))], 0.35),
 ("x", "Is it worth one honest application? If you have a real skill, a computer, and good internet, I'd say yes. But keep the income you already have, until the naira is in your bank.", [C("rc", 3, W("yes", 0.0)), S("rcn", "1", W("keep", 0.0), snd="ding"), S("rcn", "2", W("bank", 0.0), snd="ding"), S("done", "8", W("bank", 0.05))], 0.5),
], n=8, b1="", name="My verdict")
seg("cta", [
 ("o", "Send this to the friend who keeps asking if Mercor is real.", []),
])
