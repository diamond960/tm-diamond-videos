# long/15 "Fiverr: how to set up a gig that gets orders" (landscape). Screens: captures/long15_01 (official Fiverr help pages, 2026-12-26).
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
HK = [{"y": 34, "h": '<span class="anton wh" style="font-size:92px">3 GIGS ON FIVERR</span>', "t": 0},
      {"y": 158, "h": '<span class="anton yel" style="font-size:124px">ONE BREAKS THE RULES</span>', "t": 0.35}]
seg("hook", [
 ("i", "You just made your first gig on Fiverr. Actually, three versions of it. In one week, one gives a buyer every reason to order. One gets ignored. And one breaks Fiverr's rules.", [S("tx", "wall", B(0.0))]),
 ("i", "Quick note before we start. This video is for education only. I'm not paid by Fiverr, and nobody can promise you'll earn. It depends on your country, your time, your skills, and the work available.", [], 0.45),
 ("i", "Gig A. I will do any job for you. Five dollars, one package, and a group photo.", [C("of", 1, W("gig", 0.0))], 0.3),
 ("i", "Gig B. I will design a modern logo for your small business. Three packages, a clear sample, and answers to common questions.", [C("of", 2, W("gig", 0.0))], 0.3),
 ("i", "Gig C. I will design your logo. And the picture says, WhatsApp me for fifty percent off, with a phone number.", [C("of", 3, W("gig", 0.0))], 0.4),
 ("i", "So which one gets ignored, and which one breaks the rules? Pick now. I'll show you near the end.", [], 0.45),
 ("i", "And one more guess. A buyer pays fifty dollars for your gig. How much reaches you, and how many days until you can withdraw it? Hold that number.", [], 0.45),
 ("i", "By the end, you'll set up a real gig, in eight steps. And you never pay anyone to start.", [], 0.45),
], hw="tx", hc={"x": 800, "y": 500, "z": 0.8175, "z2": 0.8175}, hbg=0.0, hk=HK,
   chips=["Join", "Seller", "Title", "Pricing", "Description", "Gallery", "Publish", "Get paid", "7 days"])
seg("f1", [
 ("t", "Step one. Check that you can join.", TK(1), 0.3),
 ("x", "Fiverr is a freelance marketplace, run by {Fiverr International,|Fiverr International,} a company based in Israel. You don't apply to jobs. You post a gig, a service with a price, and buyers come to you.", [*G("s1_home", W("fiverr", -0.1), True)], 0.3),
 ("x", "Joining is free. Fiverr's help page says all users must be at least eighteen years of age. Between thirteen and seventeen, you can only use Fiverr through a parent or guardian's account. Under thirteen, not at all.", [*G("s1_age_z", W("fiverrs", -0.3), True)], 0.35),
 ("x", "The help page even answers, can I have more than one freelancer account? No. You may only have one. So don't open a second one, and don't use anyone else's.", [*G("s1_one_z", W("help", -0.3), True)], 0.3),
 ("x", "Now, can you join from Nigeria, or from the United States? Fiverr doesn't publish a list of blocked countries. Its policy page has a section called, user forbidden country. Where Fiverr can't serve you, the message says, Fiverr is not available to citizens from your country or region.", [*G("s1_res_z", W("fiverr", -0.2, 1), True)], 0.35),
 ("x", "So sign up with your real details. If you don't see that message, you can carry on. And never use a fake location to get in. Fiverr lists a fake name or location as a reason to restrict an account.", [*G("s1_fake_z", W("never", -0.2))], 0.3),
 ("x", "Here's what you need. A computer, because gig creation is only available on desktop. An email address. A phone number you can verify. And one skill you can really deliver.", [*TX("b1", W("heres", -0.2)), C("b1", 1, W("computer", 0.0)), C("b1", 2, W("email", 0.0)), C("b1", 3, W("phone", 0.0)), C("b1", 4, W("skill", 0.0))], 0.3),
 ("x", "And one warning. Your username can't be changed once your account is created. So pick it carefully, today.", [C("b1", 5, W("username", 0.0)), DONE(1, W("today", 0.0))], 0.5),
], n=1, b1="", name="Can you join?")
seg("f2", [
 ("t", "Step two. Become a seller.", TK(2), 0.3),
 ("x", "First, a normal account. Click Join, continue with your email, choose your username, and type the code Fiverr sends you.", [*TX("ac", W("first", -0.2)), C("ac", 1, W("join", 0.0)), C("ac", 2, W("username", 0.0)), C("ac", 3, W("code", 0.0))], 0.3),
 ("x", "Then click your profile picture, and choose Become a Seller. Fiverr shows you three short videos. Watch them. They explain what gets accounts in trouble.", [*G("s2_seller_z", W("then", -0.2), True)], 0.35),
 ("x", "Next, fill in the mandatory fields. Your real name, a real photo of you, your skills, and a short description. Then verify your phone.", [*TX("ac", W("next", -0.2)), C("ac", 4, W("mandatory", 0.0)), C("ac", 5, W("phone", 0.0))], 0.3),
 ("x", "And here's the part most people miss. The help page says all freelancers are reviewed during sign up and gig creation, and are subject to approval by Fiverr.", [*G("s2_appr_z", W("help", -0.3), True)], 0.35),
 ("x", "So you're not just filling a form. A real check is happening. Honest details pass. Copied photos and fake names don't.", [DONE(2, W("dont", 0.0))], 0.5),
], n=2, b1="", name="Become a seller")
seg("f3", [
 ("t", "Step three. A title a buyer actually clicks.", TK(3), 0.3),
 ("x", "Creating a gig has six parts. Overview, pricing, description, requirements, gallery, and publish. We'll do them in order.", [*G("s3_steps", W("creating", -0.2), True)], 0.3),
 ("x", "The overview starts with your title. Fiverr fills in the first two words for you. I will.", [], 0.3),
 ("x", "Fiverr's best practices page says, start with a strong verb, and use the most relevant keyword. The word a buyer would really type in the search box.", [*G("s3_verb_z", W("fiverrs", -0.2), True)], 0.35),
 ("x", "So not, I will do any job for you. That's gig A. Nobody searches for any job. Say what you do, and who it's for.", [*TX("t3", W("so", -0.2)), C("t3", 1, W("any", 0.0)), C("t3", 2, W("say", 0.0))], 0.3),
 ("x", "Like, I will design a modern logo for your small business. Or, I will clean up your Excel data in twenty four hours.", [C("t3", 3, W("modern", 0.0)), C("t3", 4, W("excel", 0.0))], 0.3),
 ("x", "And keep the title clean. The help page says to avoid special characters, like the and sign, the slash, quote marks, and the plus sign.", [], 0.3),
 ("x", "Then pick your category carefully. The help page says you can't change the category after the gig is published.", [*G("s3_cat_z", W("then", -0.2), True)], 0.35),
 ("x", "And add your tags, the short words buyers search for. The help page says, use all five search tags. So gig A gets ignored, not because the seller is bad, but because no buyer can find it, or understand it.", [*G("s3_tags_z", W("help", -0.2)), DONE(3, W("understand", 0.0))], 0.5),
], n=3, b1="", name="Your title")
seg("f4", [
 ("t", "Step four. Scope and pricing.", TK(4), 0.3),
 ("x", "You can offer up to three packages. Basic, Standard, and Premium. Each one has its own price, its own delivery time, and its own number of revisions.", [*G("s4_pkg_z", W("you", -0.2), True)], 0.35),
 ("x", "The minimum starting price is five dollars, though some categories have a higher minimum.", [], 0.3),
 ("x", "Here's a simple shape. Basic, one logo idea, three days, one revision. Standard, three ideas and the source file. Premium, everything, plus a social media kit.", [*TX("pk", W("heres", -0.2)), C("pk", 1, W("basic", 0.0)), C("pk", 2, W("standard", 0.0)), C("pk", 3, W("premium", 0.0))], 0.35),
 ("x", "Price it so you're happy doing the work, and remember one thing. You don't get the full price.", [C("pk", 4, W("happy", 0.0))], 0.3),
 ("x", "And be careful with delivery time. Fiverr's own tip is, set realistic delivery times. Under promising and over delivering is better for your reviews than the reverse. So promise a time you can beat.", [*G("s4_deliv_z", W("fiverrs", -0.2), True)], 0.3),
 ("x", "Fiverr's pricing tip says it plainly. Your earnings are eighty percent of the purchased amount. Keep that number. You'll need it for the guess.", [*G("s4_80_z", W("fiverrs", -0.2), True), DONE(4, W("guess", 0.0))], 0.5),
], n=4, b1="", name="Your pricing")
seg("f5", [
 ("t", "You're halfway. So, which gig gets ignored, and which one breaks the rules?", TX("score", B(-0.35)), 0.35),
 ("x", "Well, you already know about gig A. So write the letter of the rule breaker in the comments now, before I show you. And subscribe, so you don't miss the answer.", [], 0.45),
 ("x", "Step five. The description, and the questions.", [*TX("q5", W("step", -0.3))], 0.3),
 ("x", "Your description can be up to one thousand two hundred characters. That's about two short paragraphs. Use them like this.", [*G("s5_desc_z", W("your", -0.2), True)], 0.35),
 ("x", "One, who it's for, in the buyer's words. Two, exactly what they get. Three, how long it takes. Four, what you need from them.", [*TX("ds", W("one", -0.2)), C("ds", 1, W("one", 0.0)), C("ds", 2, W("two", 0.0)), C("ds", 3, W("three", 0.0)), C("ds", 4, W("four", 0.0))], 0.3),
 ("x", "Then add up to ten questions and answers. Do I get the source file? Can you change the colors? Every answer is one less message.", [*TX("fq", W("then", -0.2)), C("fq", 1, W("source", 0.0)), C("fq", 2, W("colors", 0.0)), C("fq", 3, W("less", 0.0))], 0.35),
 ("x", "Next comes requirements. These are the questions a buyer answers when they order. For a logo, the business name, the colors they like, and an example they love.", [*TX("rq", W("next", -0.2)), C("rq", 1, W("name", 0.0)), C("rq", 2, W("colors", 0.0)), C("rq", 3, W("example", 0.0))], 0.35),
 ("x", "Good requirements mean you can start the moment an order lands, without waiting.", [DONE(5, W("waiting", 0.0))], 0.5),
], n=5, b1="", name="Your description")
seg("f6", [
 ("t", "Step six. The gallery.", TK(6), 0.3),
 ("x", "You must upload at least one image to publish your gig, and you can add up to three.", [*G("s6_img_z", W("you", -0.2), True)], 0.35),
 ("x", "The help page recommends twelve hundred eighty by seven sixty nine pixels. So make your picture wide, clear, and simple.", [*G("s6_size_z", W("help", -0.2))], 0.3),
 ("x", "No clients yet? Make a sample. Design a logo for a made up bakery, and show that. That's gig B's clear sample.", [*TX("gl", W("no", -0.2)), C("gl", 1, W("sample", 0.0)), C("gl", 2, W("bakery", 0.0))], 0.35),
 ("x", "You can also add a short video, twenty to sixty seconds. The best practices page says gigs with videos perform better. Your phone is enough. Show your face, and show your work.", [*G("s6_vid_z", W("best", -0.2), True)], 0.35),
 ("x", "You can also add up to two {PDFs,|P D Fs,} but buyers only see the first three pages. So put your best work on page one.", [], 0.3),
 ("x", "And never put a phone number, an email, or a link in your pictures. Remember that. It's the answer to the guess.", [*TX("gl", W("and", -0.2)), C("gl", 3, W("never", 0.0)), DONE(6, W("guess", 0.0))], 0.5),
], n=6, b1="", name="Your gallery")
seg("f7", [
 ("t", "Step seven. Publish. And the gig that breaks the rules.", TX("show", B(-0.35)), 0.35),
 ("x", "Before you can publish, Fiverr checks a few things. The help page says, if you haven't already, complete phone verification before publishing.", [*G("s7_phone_z", W("before", -0.2), True)], 0.35),
 ("x", "Your email must be verified, and your personal details filled in. And as a new freelancer, you can have up to four gigs.", [*G("s7_four_z", W("new", -0.3))], 0.35),
 ("x", "Now, gig C. The picture says, WhatsApp me for fifty percent off, with a phone number.", [*TX("show", W("now", -0.2)), C("show", 1, W("whatsapp", 0.0)), C("show", 2, W("number", 0.0))], 0.4),
 ("x", "So. Is this one safe? Three. Two. One.", [S("quiz", "1", W("is", 0.0), snd="pop"), S("quiz", "0", W("one", 0.45, 1))], 0.4),
 ("x", "This one breaks the rules.", [S("trap", "1", W("breaks", -0.1), snd="buzz")], 0.8),
 ("x", "Fiverr's policy page has a rule with this exact name. Contact info in gig images. It says Fiverr does not allow external payment methods, and personal contact details, in gig images, such as email addresses and phone numbers.", [S("trap", "0", B(-0.1)), *G("s7_img_z", W("fiverrs", 0.0), True)], 0.35),
 ("x", "The same rule covers your gig text too. And the best practices page says, keep all business communication on Fiverr, to stay protected and supported. If a buyer pays you outside Fiverr, Fiverr can't help you when something goes wrong.", [*G("s7_off_z", W("same", -0.2), True), *G("s7_comm_z", W("best", -0.2))], 0.4),
 ("x", "One more rule from the same page. Do not ask clients for positive reviews. Do great work, and let the review come by itself.", [*G("s7_rev_z", W("one", -0.2))], 0.35),
 ("x", "So, gig A gets ignored. Gig C breaks the rules. And gig B gives a buyer every reason to order. It still isn't a promise. But it's the one a buyer can find, understand, and trust.", [*TX("rv", W("so", -0.2)), C("rv", 1, W("ignored", 0.0)), C("rv", 2, W("rules", 0.0)), C("rv", 3, W("trust", 0.0)), DONE(7, W("trust", 0.0))], 0.5),
], n=7, b1="", name="Publish")
seg("f8", [
 ("t", "Step eight. How you really get paid.", TK(8), 0.3),
 ("x", "A buyer orders, and pays Fiverr first. You do the work, and click deliver your order. The buyer has three days to respond. If they don't, the order is treated as complete.", [*TX("od", W("a", -0.2)), C("od", 1, W("pays", 0.0)), C("od", 2, W("deliver", 0.0)), C("od", 3, W("three", 0.0)), C("od", 4, W("complete", 0.0))], 0.35),
 ("x", "Then comes the wait. Fiverr's help page answers the question, how long does it take to receive revenues from an order? Funds are subject to a fourteen day clearing period, before they become available for withdrawal. Top rated sellers wait less.", [*G("s8_clear_z", W("then", -0.2), True)], 0.35),
 ("x", "Now, the payout methods. Fiverr's withdrawal page lists PayPal, a bank transfer through Payoneer, and a Payoneer account. Each one has its own fee, minimum, and waiting time.", [*G("s8_tbl", W("now", -0.2), True)], 0.35),
 ("x", "Bank transfer, twenty dollars minimum. Payoneer account, ten dollars minimum, up to two business days. PayPal, one dollar minimum, but only if your PayPal account can receive money where you live. Check that first.", [*TX("po", W("bank", -0.2)), C("po", 1, W("bank", 0.0)), C("po", 2, W("payoneer", 0.0)), C("po", 3, W("paypal", 0.0))], 0.35),
 ("x", "Fiverr's Payoneer page also says Payoneer availability depends on your country. And Payoneer itself says account approvals can take seventy two hours. So set it up early.", [*G("s8_pay_z", W("fiverrs", -0.2), True), *G("s8_72_z", W("payoneer", -0.2, 2))], 0.35),
 ("x", "And when you add or change a payout method, there's a waiting period of twenty four hours, before you can withdraw with it. Another reason not to leave it to the last day.", [*G("s8_24_z", W("and", -0.2))], 0.35),
 ("x", "Two more rules. You must be at least eighteen years old to withdraw earnings. And can you cancel a withdrawal? No. Fiverr says withdrawals can't be cancelled or reversed once processed. So check your details twice.", [*G("s8_age_z", W("two", -0.2), True), *G("s8_rev_z", W("can", -0.2))], 0.35),
 ("x", "So, the guess. A buyer pays fifty dollars. You receive eighty percent. That's forty dollars. Then fourteen days of clearing, and a withdrawal fee, about one to three dollars, depending on the method.", [*TX("m8", W("so", -0.2)), C("m8", 1, W("fifty", 0.0)), C("m8", 2, W("forty", 0.0)), C("m8", 3, W("fourteen", 0.0))], 0.4),
 ("x", "So about thirty seven to thirty nine dollars, around two weeks after the order is complete, before your bank's own fees. Did you guess that close?", [C("m8", 4, W("thirty", 0.0)), DONE(8, W("close", 0.0))], 0.5),
], n=8, b1="", name="Getting paid")
seg("f9", [
 ("t", "Now a speed round. How old must you be to sell on your own account?", TX("spd", B(-0.35)), 0.4),
 ("x", "Eighteen. How many tags can a gig have? Up to five. And how long is the clearing period? Fourteen days, for most new sellers.", [C("spd", 1, W("eighteen", 0.0)), C("spd", 2, W("five", 0.0)), C("spd", 3, W("fourteen", 0.0))], 0.4),
 ("x", "Now, here's your seven day plan.", [*TX("plan", W("now", -0.3))], 0.3),
 ("x", "Day one. Sign up with your real name, become a seller, and verify your phone.", [C("plan", 1, W("sign", 0.0))], 0.3),
 ("x", "Day two. Pick one skill, and write your title with a strong verb and a real keyword.", [C("plan", 2, W("title", 0.0))], 0.3),
 ("x", "Day three. Make one sample, and turn it into your gallery picture.", [C("plan", 3, W("sample", 0.0))], 0.3),
 ("x", "Day four. Write your three packages, your description, and five questions with answers.", [C("plan", 4, W("packages", 0.0))], 0.3),
 ("x", "Days five to seven. Publish, set up your payout method early, and answer every message on Fiverr, quickly and politely.", [C("plan", 5, W("publish", 0.0))], 0.35),
 ("x", "Will you get an order in seven days? Maybe not. Many new sellers wait a while for the first one. But your gig will be set up the right way, and ready.", [], 0.5),
], n=9, b1="", name="Your 7 days")
seg("cta", [
 ("o", "Three gigs. One ignored, one that breaks the rules, and one a buyer can trust. Did you pick gig C? Tell me honestly in the comments.", [*TX("recap", B(-0.3)), S("rc", "3", W("three", 0.2), snd="pop")], 0.4),
 ("o", "Remember: a real app never asks you to pay to join. If anyone asks for money first, walk away. And next, I'll show you how to set up for remote work. Your laptop, backup internet, and getting paid from abroad.", [S("rcn", "1", W("remember", 0.0), snd="ding"), S("rcn", "2", W("next", -0.1), snd="pop")], 0.35),
 ("o", "Know someone with a skill, who keeps saying they'll start next month? Send them this, before next month comes again.", [], 0.35),
 ("o", "Save this, and follow {TM_diamond.|T M Diamond.}", []),
])
